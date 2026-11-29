import {
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";

import type { Locale } from "@/content/types";
import { getDateKeyInTimeZone } from "@/lib/validation/reservation";

import { MapCard } from "./MapCard";
import { OpeningHoursTable } from "./OpeningHoursTable";
import { ReservationForm } from "./ReservationForm";
import { visitCopy } from "./copy";

function tomorrow(): string {
  return getDateKeyInTimeZone(new Date(Date.now() + 86_400_000));
}

afterEach(() => {
  vi.unstubAllGlobals();
});

function renderForm(locale: Locale = "de") {
  const copy = visitCopy[locale];
  const fetchMock = vi.fn();
  vi.stubGlobal("fetch", fetchMock);
  render(
    <ReservationForm
      locale={locale}
      privacyHref={`/${locale}/datenschutz`}
      note="Anfrage – wir bestätigen telefonisch oder per E-Mail."
    />,
  );
  return { copy, fetchMock };
}

function fillValidForm(copy = visitCopy.de) {
  fireEvent.change(screen.getByLabelText(copy.form.name), {
    target: { value: "Lan Nguyen" },
  });
  fireEvent.change(screen.getByLabelText(copy.form.phone), {
    target: { value: "0341 1234567" },
  });
  fireEvent.change(screen.getByLabelText(copy.form.email), {
    target: { value: "lan@example.com" },
  });
  fireEvent.change(screen.getByLabelText(copy.form.date), {
    target: { value: tomorrow() },
  });
  fireEvent.change(screen.getByLabelText(copy.form.time), {
    target: { value: "18:00" },
  });
  fireEvent.click(screen.getByRole("checkbox"));
}

describe("MapCard", () => {
  it("creates the OSM iframe only after the user clicks", async () => {
    const user = userEvent.setup();
    const { container } = render(
      <MapCard
        locale="de"
        loadLabel="Karte laden"
        noteLabel="Die Karte wird erst nach Klick geladen."
      />,
    );

    expect(container.querySelector("iframe")).toBeNull();
    expect(screen.getByText(visitCopy.de.mapPrivacy)).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Karte laden" }));

    const iframe = container.querySelector("iframe");
    expect(iframe).not.toBeNull();
    expect(iframe?.getAttribute("src")).toContain(
      "openstreetmap.org/export/embed.html",
    );
    expect(iframe?.getAttribute("src")).toContain(
      "marker=51.331022%2C12.3177445",
    );
    expect(iframe?.getAttribute("title")).toContain("Lützner");
    expect(
      screen.queryByRole("button", { name: "Karte laden" }),
    ).not.toBeInTheDocument();
  });
});

describe("OpeningHoursTable", () => {
  it("renders every weekday with the configured hours", () => {
    const { container } = render(
      <OpeningHoursTable locale="de" caption="Öffnungszeiten" />,
    );

    expect(screen.getByText("Montag")).toBeInTheDocument();
    expect(screen.getByText("Sonntag")).toBeInTheDocument();
    expect(screen.getAllByText("12:00 – 22:00")).toHaveLength(7);
    expect(container.querySelector("caption")).toHaveTextContent(
      "Öffnungszeiten",
    );
  });

  it("localizes weekday labels", () => {
    render(<OpeningHoursTable locale="vi" caption="Giờ mở cửa" />);

    expect(screen.getByText("Thứ Hai")).toBeInTheDocument();
    expect(screen.getByText("Chủ Nhật")).toBeInTheDocument();
  });
});

describe("ReservationForm", () => {
  it("renders accessible fields, time slots, and the honeypot", () => {
    const { copy } = renderForm();

    expect(screen.getByLabelText(copy.form.name)).toBeInTheDocument();
    expect(screen.getByLabelText(copy.form.phone)).toBeInTheDocument();
    expect(screen.getByLabelText(copy.form.email)).toBeInTheDocument();
    expect(screen.getByLabelText(copy.form.date)).toBeInTheDocument();
    expect(screen.getByLabelText(copy.form.notes)).toBeInTheDocument();

    const timeSelect = screen.getByLabelText(copy.form.time);
    expect(
      within(timeSelect).getByRole("option", { name: "12:00" }),
    ).toBeInTheDocument();
    expect(
      within(timeSelect).getByRole("option", { name: "21:30" }),
    ).toBeInTheDocument();
    expect(
      within(timeSelect).queryByRole("option", { name: "22:00" }),
    ).toBeNull();

    const partySelect = screen.getByLabelText(copy.form.party);
    expect(within(partySelect).getAllByRole("option")).toHaveLength(12);
    expect(
      within(partySelect).queryByRole("option", { name: "13" }),
    ).toBeNull();

    const honeypot = document.querySelector<HTMLInputElement>(
      'input[name="website"]',
    );
    expect(honeypot).not.toBeNull();
    expect(honeypot?.tabIndex).toBe(-1);
    expect(honeypot?.closest("[aria-hidden='true']")).not.toBeNull();
  });

  it("shows localized validation errors and does not submit incomplete data", async () => {
    const user = userEvent.setup();
    const { copy, fetchMock } = renderForm();

    await user.click(screen.getByRole("button", { name: copy.form.submit }));

    expect(
      await screen.findByText(copy.form.errors.name),
    ).toBeInTheDocument();
    expect(screen.getByText(copy.form.errors.privacy)).toBeInTheDocument();
    expect(screen.getByText(copy.form.errors.dateInvalid)).toBeInTheDocument();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("posts a valid request and shows the success state", async () => {
    const user = userEvent.setup();
    const { copy, fetchMock } = renderForm();
    fetchMock.mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => ({ ok: true }),
    });

    fillValidForm(copy);
    const startedAt = document.querySelector<HTMLInputElement>(
      'input[name="renderedAt"]',
    );
    expect(startedAt?.value).not.toBe("");
    await user.click(screen.getByRole("button", { name: copy.form.submit }));

    expect(
      await screen.findByText(copy.form.successTitle),
    ).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveFocus();

    await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(1));
    const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
    expect(url).toBe("/api/reservation");
    const body = JSON.parse(String(init.body));
    expect(body).toMatchObject({
      name: "Lan Nguyen",
      phone: "0341 1234567",
      email: "lan@example.com",
      time: "18:00",
      partySize: 2,
      notes: "",
      privacy: true,
    });
    expect(body.date).toBe(tomorrow());
    expect(typeof body.renderedAt).toBe("number");
    expect(body.renderedAt).toBeGreaterThan(0);
    expect(body).not.toHaveProperty("website", "spam");
  });

  it("allows a second request after the success state", async () => {
    const user = userEvent.setup();
    const { copy, fetchMock } = renderForm();
    fetchMock.mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => ({ ok: true }),
    });

    fillValidForm(copy);
    await user.click(screen.getByRole("button", { name: copy.form.submit }));
    await screen.findByText(copy.form.successTitle);

    await user.click(screen.getByRole("button", { name: copy.form.another }));
    expect(screen.getByLabelText(copy.form.name)).toBeInTheDocument();

    fillValidForm(copy);
    await user.click(screen.getByRole("button", { name: copy.form.submit }));

    await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(2));
    const secondBody = JSON.parse(
      String((fetchMock.mock.calls[1] as [string, RequestInit])[1].body),
    );
    expect(secondBody.renderedAt).toBeGreaterThan(0);
    expect(
      await screen.findByText(copy.form.successTitle),
    ).toBeInTheDocument();
  });

  it("shows the error state with a phone fallback", async () => {
    const user = userEvent.setup();
    const { copy, fetchMock } = renderForm();
    fetchMock.mockResolvedValue({
      ok: false,
      status: 503,
      json: async () => ({ ok: false, error: "unavailable" }),
    });

    fillValidForm(copy);
    await user.click(screen.getByRole("button", { name: copy.form.submit }));

    expect(
      await screen.findByText(copy.form.errorTitle),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "0341 24706728" }),
    ).toHaveAttribute("href", "tel:+4934124706728");
    expect(
      screen.getByRole("link", { name: "0341 24841334" }),
    ).toBeInTheDocument();
  });

  it("renders Vietnamese field labels", () => {
    const { copy } = renderForm("vi");

    expect(screen.getByLabelText(copy.form.name)).toBeInTheDocument();
    expect(screen.getByLabelText(copy.form.party)).toBeInTheDocument();
    expect(screen.getByText(copy.form.cardTitle)).toBeInTheDocument();
  });
});
