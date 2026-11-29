import type { MenuCategory, MenuItem } from "@/content/types";

export const sushiCategories: MenuCategory[] = [
  {
    "id": "sushi-menus",
    "group": "sushi",
    "name": {
      "de": "Sushi Menüs",
      "en": "Sushi Menus",
      "vi": "Set sushi"
    },
    "order": 1
  },
  {
    "id": "maki",
    "group": "sushi",
    "name": {
      "de": "Maki",
      "en": "Maki",
      "vi": "Maki"
    },
    "order": 2
  },
  {
    "id": "inside-out",
    "group": "sushi",
    "name": {
      "de": "Inside Out",
      "en": "Inside Out",
      "vi": "Sushi cuộn ngược"
    },
    "order": 3
  },
  {
    "id": "crunchy-inside-out",
    "group": "sushi",
    "name": {
      "de": "Crunchy Inside Out",
      "en": "Crunchy Inside Out",
      "vi": "Sushi cuộn ngược giòn"
    },
    "order": 4
  },
  {
    "id": "sashimi",
    "group": "sushi",
    "name": {
      "de": "Sashimi",
      "en": "Sashimi",
      "vi": "Sashimi"
    },
    "order": 5
  },
  {
    "id": "nigiri",
    "group": "sushi",
    "name": {
      "de": "Nigiri",
      "en": "Nigiri",
      "vi": "Nigiri"
    },
    "order": 6
  },
  {
    "id": "panierte-big",
    "group": "sushi",
    "name": {
      "de": "Panierte Big Rolls",
      "en": "Breaded Big Rolls",
      "vi": "Cuộn lớn tẩm bột chiên"
    },
    "order": 7
  },
  {
    "id": "panierte-mini",
    "group": "sushi",
    "name": {
      "de": "Panierte Mini Rolls",
      "en": "Breaded Mini Rolls",
      "vi": "Cuộn nhỏ tẩm bột chiên"
    },
    "order": 8
  },
  {
    "id": "special-rolls",
    "group": "sushi",
    "name": {
      "de": "Special Rolls",
      "en": "Special Rolls",
      "vi": "Cuộn đặc biệt"
    },
    "order": 9
  },
  {
    "id": "fire-special-nigiri",
    "group": "sushi",
    "name": {
      "de": "Fire Special Nigiri",
      "en": "Fire Special Nigiri",
      "vi": "Nigiri đặc biệt nướng lửa"
    },
    "order": 10
  },
  {
    "id": "temaki",
    "group": "sushi",
    "name": {
      "de": "Temaki",
      "en": "Temaki",
      "vi": "Temaki"
    },
    "order": 11
  }
];

export const sushiMenu: MenuItem[] = [
  {
    "id": "S1",
    "categoryId": "sushi-menus",
    "name": {
      "de": "Menü 1",
      "en": "Menu 1",
      "vi": "Set 1"
    },
    "description": {
      "de": "8 Kappa Maki, 8 Kamayo Maki, 8 Avocado Maki, 2 Nigiri, 1 Avocado, 1 Shiitake",
      "en": "8 Kappa Maki, 8 Kamayo Maki, 8 Avocado Maki, 2 Nigiri, 1 avocado, 1 shiitake",
      "vi": "8 Kappa Maki, 8 Kamayo Maki, 8 Avocado Maki, 2 Nigiri, 1 bơ, 1 nấm hương"
    },
    "allergens": [
      "A",
      "D",
      "F"
    ],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "Standard",
          "en": "Standard",
          "vi": "Tiêu chuẩn"
        },
        "priceCents": 990,
        "allergens": []
      }
    ]
  },
  {
    "id": "S2",
    "categoryId": "sushi-menus",
    "name": {
      "de": "Menü 2",
      "en": "Menu 2",
      "vi": "Set 2"
    },
    "description": {
      "de": "8 Oshinko Maki, 8 Avocado Rollen, 2 Nigiri, 1 Shiitake, 1 Inari",
      "en": "8 Oshinko Maki, 8 avocado rolls, 2 Nigiri, 1 shiitake, 1 inari",
      "vi": "8 Oshinko Maki, 8 cuộn bơ, 2 Nigiri, 1 nấm hương, 1 inari"
    },
    "allergens": [],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "Standard",
          "en": "Standard",
          "vi": "Tiêu chuẩn"
        },
        "priceCents": 1150,
        "allergens": []
      }
    ]
  },
  {
    "id": "S3",
    "categoryId": "sushi-menus",
    "name": {
      "de": "Menü 3",
      "en": "Menu 3",
      "vi": "Set 3"
    },
    "description": {
      "de": "1 Miso, 8 Paprika Maki, 8 Veggie I-O, 3 Nigiri, 1 Kampyo, 1 Avocado, 1 Shiitake",
      "en": "1 miso soup, 8 Paprika Maki, 8 Veggie Inside Out, 3 Nigiri, 1 kampyo, 1 avocado, 1 shiitake",
      "vi": "1 súp miso, 8 Paprika Maki, 8 Veggie Inside Out, 3 Nigiri, 1 kampyo, 1 bơ, 1 nấm hương"
    },
    "allergens": [],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "Standard",
          "en": "Standard",
          "vi": "Tiêu chuẩn"
        },
        "priceCents": 1490,
        "allergens": []
      }
    ]
  },
  {
    "id": "S4",
    "categoryId": "sushi-menus",
    "name": {
      "de": "Menü 4",
      "en": "Menu 4",
      "vi": "Set 4"
    },
    "description": {
      "de": "8 Kali Maki, 8 Sake Maki, 2 Nigiri: Sake",
      "en": "8 Kali Maki, 8 Sake Maki, 2 Nigiri: sake",
      "vi": "8 Kali Maki, 8 Sake Maki, 2 Nigiri: cá hồi"
    },
    "allergens": [],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "Standard",
          "en": "Standard",
          "vi": "Tiêu chuẩn"
        },
        "priceCents": 1090,
        "allergens": []
      }
    ]
  },
  {
    "id": "S5",
    "categoryId": "sushi-menus",
    "name": {
      "de": "Menü 5",
      "en": "Menu 5",
      "vi": "Set 5"
    },
    "description": {
      "de": "8 Sake Maki, 4 Kali I-O, 1 Maguro Nigiri, 1 Sake Nigiri",
      "en": "8 Sake Maki, 4 Kali Inside Out, 1 Maguro Nigiri, 1 Sake Nigiri",
      "vi": "8 Sake Maki, 4 Kali Inside Out, 1 Nigiri cá ngừ, 1 Nigiri cá hồi"
    },
    "allergens": [],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "Standard",
          "en": "Standard",
          "vi": "Tiêu chuẩn"
        },
        "priceCents": 1190,
        "allergens": []
      }
    ]
  },
  {
    "id": "S6",
    "categoryId": "sushi-menus",
    "name": {
      "de": "Menü 6",
      "en": "Menu 6",
      "vi": "Set 6"
    },
    "description": {
      "de": "8 Sake Roll, 8 Ebi Maki, 2 Nigiri: Sake, Maguro",
      "en": "8 Sake Roll, 8 Ebi Maki, 2 Nigiri: sake, maguro",
      "vi": "8 Sake Roll, 8 Ebi Maki, 2 Nigiri: cá hồi, cá ngừ"
    },
    "allergens": [],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "Standard",
          "en": "Standard",
          "vi": "Tiêu chuẩn"
        },
        "priceCents": 1390,
        "allergens": []
      }
    ]
  },
  {
    "id": "S7",
    "categoryId": "sushi-menus",
    "name": {
      "de": "Nigiri Menü",
      "en": "Nigiri Menu",
      "vi": "Set Nigiri"
    },
    "description": {
      "de": "6 Nigiri: Sake, Maguro, Ebi, Ika, Avocado, Unagi",
      "en": "6 Nigiri: sake, maguro, ebi, ika, avocado, unagi",
      "vi": "6 Nigiri: cá hồi, cá ngừ, tôm, mực, bơ, lươn"
    },
    "allergens": [
      "B"
    ],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "Standard",
          "en": "Standard",
          "vi": "Tiêu chuẩn"
        },
        "priceCents": 1490,
        "allergens": []
      }
    ]
  },
  {
    "id": "S8",
    "categoryId": "sushi-menus",
    "name": {
      "de": "Philadelphia Menü",
      "en": "Philadelphia Menu",
      "vi": "Set Philadelphia"
    },
    "description": {
      "de": "8 Philadelphia I-O, 8 Sake Avocado Maki, 2 Ebi Nigiri & 2 Sake Nigiri",
      "en": "8 Philadelphia Inside Out, 8 Sake Avocado Maki, 2 Ebi Nigiri & 2 Sake Nigiri",
      "vi": "8 Philadelphia Inside Out, 8 Sake Avocado Maki, 2 Nigiri tôm & 2 Nigiri cá hồi"
    },
    "allergens": [
      "A",
      "B",
      "D",
      "G",
      "K",
      "F"
    ],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "Standard",
          "en": "Standard",
          "vi": "Tiêu chuẩn"
        },
        "priceCents": 1790,
        "allergens": []
      }
    ]
  },
  {
    "id": "S9",
    "categoryId": "sushi-menus",
    "name": {
      "de": "Aiko Menü",
      "en": "Aiko Menu",
      "vi": "Set Aiko"
    },
    "description": {
      "de": "6 Aiko Rollen, 8 Sake Avocado Maki, 2 Maguro Nigiri & 2 Sake Nigiri",
      "en": "6 Aiko rolls, 8 Sake Avocado Maki, 2 Maguro Nigiri & 2 Sake Nigiri",
      "vi": "6 cuộn Aiko, 8 Sake Avocado Maki, 2 Nigiri cá ngừ & 2 Nigiri cá hồi"
    },
    "allergens": [],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "Standard",
          "en": "Standard",
          "vi": "Tiêu chuẩn"
        },
        "priceCents": 1890,
        "allergens": []
      }
    ]
  },
  {
    "id": "S10",
    "categoryId": "sushi-menus",
    "name": {
      "de": "Tuna Menü",
      "en": "Tuna Menu",
      "vi": "Set cá ngừ"
    },
    "description": {
      "de": "8 Maguro Crunchy, 8 Sake Avocado Maki, 2 Maguro Nigiri, 2 Lachs Nigiri",
      "en": "8 Maguro Crunchy, 8 Sake Avocado Maki, 2 Maguro Nigiri, 2 salmon nigiri",
      "vi": "8 Maguro Crunchy, 8 Sake Avocado Maki, 2 Nigiri cá ngừ, 2 Nigiri cá hồi"
    },
    "allergens": [],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "Standard",
          "en": "Standard",
          "vi": "Tiêu chuẩn"
        },
        "priceCents": 1790,
        "allergens": []
      }
    ]
  },
  {
    "id": "S11",
    "categoryId": "sushi-menus",
    "name": {
      "de": "Tori Menü",
      "en": "Tori Menu",
      "vi": "Set Tori"
    },
    "description": {
      "de": "6 Yakitori Big Rolls, 2 Tori Maki, 8 Tori I-O",
      "en": "6 Yakitori Big Rolls, 2 Tori Maki, 8 Tori Inside Out",
      "vi": "6 cuộn lớn Yakitori, 2 Tori Maki, 8 Tori cuộn ngược"
    },
    "allergens": [],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "Standard",
          "en": "Standard",
          "vi": "Tiêu chuẩn"
        },
        "priceCents": 1590,
        "allergens": []
      }
    ]
  },
  {
    "id": "S12",
    "categoryId": "sushi-menus",
    "name": {
      "de": "Deluxe Menü (Für 2 Personen)",
      "en": "Deluxe Menu (for 2 people)",
      "vi": "Set Deluxe (cho 2 người)"
    },
    "description": {
      "de": "8 Sake Maki, 8 California Maki, 8 Sake I-O, 8 Sake Rolls, 8 Ebi Rolls, 2 Nigiri Sake, 2 Nigiri Sake, 2 Nigiri Maguro",
      "en": "8 Sake Maki, 8 California Maki, 8 Sake Inside Out, 8 Sake Rolls, 8 Ebi Rolls, 2 Nigiri Sake, 2 Nigiri Sake, 2 Nigiri Maguro",
      "vi": "8 Sake Maki, 8 California Maki, 8 Sake Inside Out, 8 Sake Rolls, 8 Ebi Rolls, 2 Nigiri cá hồi, 2 Nigiri cá hồi, 2 Nigiri cá ngừ"
    },
    "allergens": [],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "Standard",
          "en": "Standard",
          "vi": "Tiêu chuẩn"
        },
        "priceCents": 3200,
        "allergens": []
      }
    ]
  },
  {
    "id": "S13",
    "categoryId": "sushi-menus",
    "name": {
      "de": "Deluxe Menü 3S",
      "en": "Deluxe Menu 3S",
      "vi": "Set Deluxe 3S"
    },
    "description": {
      "de": "8 Ebi Tempura I-O, 8 Sake I-O, 6 Sake Sashimi, 6 3S Rollen, 8 California Maki, 8 Sake Maki, 1 Sake Nigiri, 1 Maguro Nigiri & 1 Ebi Nigiri",
      "en": "8 Ebi Tempura Inside Out, 8 Sake Inside Out, 6 Sake Sashimi, 6 3S rolls, 8 California Maki, 8 Sake Maki, 1 Sake Nigiri, 1 Maguro Nigiri & 1 Ebi Nigiri",
      "vi": "8 Ebi Tempura Inside Out, 8 Sake Inside Out, 6 Sashimi cá hồi, 6 cuộn 3S, 8 California Maki, 8 Sake Maki, 1 Nigiri cá hồi, 1 Nigiri cá ngừ & 1 Nigiri tôm"
    },
    "allergens": [],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "Standard",
          "en": "Standard",
          "vi": "Tiêu chuẩn"
        },
        "priceCents": 4500,
        "allergens": []
      }
    ]
  },
  {
    "id": "M1",
    "categoryId": "maki",
    "name": {
      "de": "Sake",
      "en": "Sake",
      "vi": "Sake"
    },
    "description": {
      "de": "Lachs",
      "en": "Salmon",
      "vi": "Cá hồi"
    },
    "allergens": [
      "D"
    ],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "8 Stk.",
          "en": "8 pcs",
          "vi": "8 miếng"
        },
        "priceCents": 420,
        "allergens": []
      }
    ]
  },
  {
    "id": "M2",
    "categoryId": "maki",
    "name": {
      "de": "Sake Avocado",
      "en": "Sake Avocado",
      "vi": "Sake Avocado"
    },
    "description": {
      "de": "Lachs, Avocado",
      "en": "Salmon, avocado",
      "vi": "Cá hồi, bơ"
    },
    "allergens": [
      "D"
    ],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "8 Stk.",
          "en": "8 pcs",
          "vi": "8 miếng"
        },
        "priceCents": 450,
        "allergens": []
      }
    ]
  },
  {
    "id": "M3",
    "categoryId": "maki",
    "name": {
      "de": "Sake Kappa",
      "en": "Sake Kappa",
      "vi": "Sake Kappa"
    },
    "description": {
      "de": "Lachs, Gurke",
      "en": "Salmon, cucumber",
      "vi": "Cá hồi, dưa chuột"
    },
    "allergens": [
      "D"
    ],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "8 Stk.",
          "en": "8 pcs",
          "vi": "8 miếng"
        },
        "priceCents": 450,
        "allergens": []
      }
    ]
  },
  {
    "id": "M4",
    "categoryId": "maki",
    "name": {
      "de": "Tekka",
      "en": "Tekka",
      "vi": "Tekka"
    },
    "description": {
      "de": "Thunfisch",
      "en": "Tuna",
      "vi": "Cá ngừ"
    },
    "allergens": [
      "D"
    ],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "8 Stk.",
          "en": "8 pcs",
          "vi": "8 miếng"
        },
        "priceCents": 450,
        "allergens": []
      }
    ]
  },
  {
    "id": "M5",
    "categoryId": "maki",
    "name": {
      "de": "Spicy Tuna",
      "en": "Spicy Tuna",
      "vi": "Spicy Tuna"
    },
    "description": {
      "de": "Thunfisch, Lauch, Chili",
      "en": "Tuna, leek, chili",
      "vi": "Cá ngừ, tỏi tây, ớt"
    },
    "allergens": [
      "D"
    ],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "8 Stk.",
          "en": "8 pcs",
          "vi": "8 miếng"
        },
        "priceCents": 480,
        "allergens": []
      }
    ]
  },
  {
    "id": "M6",
    "categoryId": "maki",
    "name": {
      "de": "Ebi",
      "en": "Ebi",
      "vi": "Ebi"
    },
    "description": {
      "de": "Garnelen",
      "en": "Shrimp",
      "vi": "Tôm"
    },
    "allergens": [
      "B"
    ],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "8 Stk.",
          "en": "8 pcs",
          "vi": "8 miếng"
        },
        "priceCents": 420,
        "allergens": []
      }
    ]
  },
  {
    "id": "M7",
    "categoryId": "maki",
    "name": {
      "de": "Ebi Avocado",
      "en": "Ebi Avocado",
      "vi": "Ebi Avocado"
    },
    "description": {
      "de": "Garnelen, Avocado",
      "en": "Shrimp, avocado",
      "vi": "Tôm, bơ"
    },
    "allergens": [
      "B"
    ],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "8 Stk.",
          "en": "8 pcs",
          "vi": "8 miếng"
        },
        "priceCents": 450,
        "allergens": []
      }
    ]
  },
  {
    "id": "M8",
    "categoryId": "maki",
    "name": {
      "de": "California",
      "en": "California",
      "vi": "California"
    },
    "description": {
      "de": "Surimi, Avocado",
      "en": "Surimi, avocado",
      "vi": "Surimi, bơ"
    },
    "allergens": [],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "8 Stk.",
          "en": "8 pcs",
          "vi": "8 miếng"
        },
        "priceCents": 390,
        "allergens": []
      }
    ]
  },
  {
    "id": "M9",
    "categoryId": "maki",
    "name": {
      "de": "Salmon Skin",
      "en": "Salmon Skin",
      "vi": "Salmon Skin"
    },
    "description": {
      "de": "Gegrillte Lachshaut, Unagi Soße",
      "en": "Grilled salmon skin, unagi sauce",
      "vi": "Da cá hồi nướng, sốt unagi"
    },
    "allergens": [],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "8 Stk.",
          "en": "8 pcs",
          "vi": "8 miếng"
        },
        "priceCents": 390,
        "allergens": []
      }
    ]
  },
  {
    "id": "M10",
    "categoryId": "maki",
    "name": {
      "de": "Tuna Cooked",
      "en": "Tuna Cooked",
      "vi": "Tuna Cooked"
    },
    "description": {
      "de": "Gekochter Thunfisch, Mayo, Chili, Lauch",
      "en": "Cooked tuna, mayo, chili, leek",
      "vi": "Cá ngừ nấu chín, sốt mayonnaise, ớt, tỏi tây"
    },
    "allergens": [],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "8 Stk.",
          "en": "8 pcs",
          "vi": "8 miếng"
        },
        "priceCents": 450,
        "allergens": []
      }
    ]
  },
  {
    "id": "M11",
    "categoryId": "maki",
    "name": {
      "de": "Sake Cooked",
      "en": "Salmon Cooked",
      "vi": "Cá hồi nấu chín"
    },
    "description": {
      "de": "Gekochter Lachs, Mayo, Chili",
      "en": "Cooked salmon, mayo, chili",
      "vi": "Cá hồi nấu chín, sốt mayonnaise, ớt"
    },
    "allergens": [],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "8 Stk.",
          "en": "8 pcs",
          "vi": "8 miếng"
        },
        "priceCents": 450,
        "allergens": []
      }
    ]
  },
  {
    "id": "M12",
    "categoryId": "maki",
    "name": {
      "de": "Tori",
      "en": "Tori",
      "vi": "Tori"
    },
    "description": {
      "de": "Hähnchenstreifen",
      "en": "Chicken strips",
      "vi": "Thịt gà cắt sợi"
    },
    "allergens": [],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "8 Stk.",
          "en": "8 pcs",
          "vi": "8 miếng"
        },
        "priceCents": 420,
        "allergens": []
      }
    ]
  },
  {
    "id": "M13",
    "categoryId": "maki",
    "name": {
      "de": "Kappa",
      "en": "Kappa",
      "vi": "Kappa"
    },
    "description": {
      "de": "Gurke, Frischkäse",
      "en": "Cucumber, cream cheese",
      "vi": "Dưa chuột, phô mai kem"
    },
    "allergens": [],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "8 Stk.",
          "en": "8 pcs",
          "vi": "8 miếng"
        },
        "priceCents": 390,
        "allergens": []
      }
    ]
  },
  {
    "id": "M14",
    "categoryId": "maki",
    "name": {
      "de": "Avocado",
      "en": "Avocado",
      "vi": "Avocado"
    },
    "description": {
      "de": "Avocado",
      "en": "Avocado",
      "vi": "Bơ"
    },
    "allergens": [],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "8 Stk.",
          "en": "8 pcs",
          "vi": "8 miếng"
        },
        "priceCents": 390,
        "allergens": []
      }
    ]
  },
  {
    "id": "M15",
    "categoryId": "maki",
    "name": {
      "de": "Tamago",
      "en": "Tamago",
      "vi": "Tamago"
    },
    "description": {
      "de": "Japanisches Omelett",
      "en": "Japanese omelette",
      "vi": "Trứng cuộn Nhật"
    },
    "allergens": [],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "8 Stk.",
          "en": "8 pcs",
          "vi": "8 miếng"
        },
        "priceCents": 390,
        "allergens": []
      }
    ]
  },
  {
    "id": "M16",
    "categoryId": "maki",
    "name": {
      "de": "Unagi",
      "en": "Unagi",
      "vi": "Unagi"
    },
    "description": {
      "de": "Flussaal",
      "en": "Freshwater eel",
      "vi": "Lươn nước ngọt"
    },
    "allergens": [],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "8 Stk.",
          "en": "8 pcs",
          "vi": "8 miếng"
        },
        "priceCents": 450,
        "allergens": []
      }
    ]
  },
  {
    "id": "M17",
    "categoryId": "maki",
    "name": {
      "de": "Inari",
      "en": "Inari",
      "vi": "Inari"
    },
    "description": {
      "de": "Marinierter Tofu",
      "en": "Marinated tofu",
      "vi": "Đậu hũ ướp"
    },
    "allergens": [],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "8 Stk.",
          "en": "8 pcs",
          "vi": "8 miếng"
        },
        "priceCents": 390,
        "allergens": []
      }
    ]
  },
  {
    "id": "M18",
    "categoryId": "maki",
    "name": {
      "de": "Shiitake",
      "en": "Shiitake",
      "vi": "Shiitake"
    },
    "description": {
      "de": "Japanischer Pilz",
      "en": "Japanese mushroom",
      "vi": "Nấm Nhật"
    },
    "allergens": [],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "8 Stk.",
          "en": "8 pcs",
          "vi": "8 miếng"
        },
        "priceCents": 390,
        "allergens": []
      }
    ]
  },
  {
    "id": "M19",
    "categoryId": "maki",
    "name": {
      "de": "Kampyo",
      "en": "Kampyo",
      "vi": "Kampyo"
    },
    "description": {
      "de": "Kürbis",
      "en": "Pumpkin",
      "vi": "Bí đỏ"
    },
    "allergens": [],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "8 Stk.",
          "en": "8 pcs",
          "vi": "8 miếng"
        },
        "priceCents": 390,
        "allergens": []
      }
    ]
  },
  {
    "id": "M20",
    "categoryId": "maki",
    "name": {
      "de": "Rucola",
      "en": "Rucola",
      "vi": "Rucola"
    },
    "description": {
      "de": "Rucola, Frischkäse, Sesam",
      "en": "Arugula, cream cheese, sesame",
      "vi": "Rau arugula, phô mai kem, mè"
    },
    "allergens": [],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "8 Stk.",
          "en": "8 pcs",
          "vi": "8 miếng"
        },
        "priceCents": 390,
        "allergens": []
      }
    ]
  },
  {
    "id": "M21",
    "categoryId": "maki",
    "name": {
      "de": "Paprika",
      "en": "Paprika",
      "vi": "Paprika"
    },
    "description": {
      "de": "Paprika",
      "en": "Bell pepper",
      "vi": "Ớt chuông"
    },
    "allergens": [],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "8 Stk.",
          "en": "8 pcs",
          "vi": "8 miếng"
        },
        "priceCents": 390,
        "allergens": []
      }
    ]
  },
  {
    "id": "U1",
    "categoryId": "inside-out",
    "name": {
      "de": "Sake I-O",
      "en": "Sake I-O",
      "vi": "Sake I-O"
    },
    "description": {
      "de": "Lachs, Avocado - umgedrehte Maki mit Sesam und Fischrogen",
      "en": "Salmon, avocado - inside-out maki with sesame and fish roe",
      "vi": "Cá hồi, bơ - maki cuộn ngược với mè và trứng cá"
    },
    "allergens": [],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "8 Stk.",
          "en": "8 pcs",
          "vi": "8 miếng"
        },
        "priceCents": 750,
        "allergens": []
      }
    ]
  },
  {
    "id": "U2",
    "categoryId": "inside-out",
    "name": {
      "de": "Maguro I-O",
      "en": "Maguro I-O",
      "vi": "Maguro I-O"
    },
    "description": {
      "de": "Thunfisch, Gurke - umgedrehte Maki mit Sesam und Fischrogen",
      "en": "Tuna, cucumber - inside-out maki with sesame and fish roe",
      "vi": "Cá ngừ, dưa chuột - maki cuộn ngược với mè và trứng cá"
    },
    "allergens": [],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "8 Stk.",
          "en": "8 pcs",
          "vi": "8 miếng"
        },
        "priceCents": 890,
        "allergens": []
      }
    ]
  },
  {
    "id": "U3",
    "categoryId": "inside-out",
    "name": {
      "de": "Ebi I-O",
      "en": "Ebi I-O",
      "vi": "Ebi I-O"
    },
    "description": {
      "de": "Garnelen, Avocado - umgedrehte Maki mit Sesam und Fischrogen",
      "en": "Shrimp, avocado - inside-out maki with sesame and fish roe",
      "vi": "Tôm, bơ - maki cuộn ngược với mè và trứng cá"
    },
    "allergens": [],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "8 Stk.",
          "en": "8 pcs",
          "vi": "8 miếng"
        },
        "priceCents": 850,
        "allergens": []
      }
    ]
  },
  {
    "id": "U4",
    "categoryId": "inside-out",
    "name": {
      "de": "Ebi Tempura I-O",
      "en": "Ebi Tempura I-O",
      "vi": "Ebi Tempura I-O"
    },
    "description": {
      "de": "Panierte Garnelen, Frischkäse, Gurke - umgedrehte Maki mit Sesam und Fischrogen",
      "en": "Breaded shrimp, cream cheese, cucumber - inside-out maki with sesame and fish roe",
      "vi": "Tôm tẩm bột chiên, phô mai kem, dưa chuột - maki cuộn ngược với mè và trứng cá"
    },
    "allergens": [],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "8 Stk.",
          "en": "8 pcs",
          "vi": "8 miếng"
        },
        "priceCents": 890,
        "allergens": []
      }
    ]
  },
  {
    "id": "U5",
    "categoryId": "inside-out",
    "name": {
      "de": "Veggie I-O",
      "en": "Veggie I-O",
      "vi": "Veggie I-O"
    },
    "description": {
      "de": "Kürbis, Rettich, Avocado, Sesam - umgedrehte Maki mit Sesam",
      "en": "Pumpkin, radish, avocado, sesame - inside-out maki with sesame",
      "vi": "Bí đỏ, củ cải, bơ, mè - maki cuộn ngược với mè"
    },
    "allergens": [],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "8 Stk.",
          "en": "8 pcs",
          "vi": "8 miếng"
        },
        "priceCents": 720,
        "allergens": []
      }
    ]
  },
  {
    "id": "U6",
    "categoryId": "inside-out",
    "name": {
      "de": "Rucola Kappa I-O",
      "en": "Rucola Kappa I-O",
      "vi": "Rucola Kappa I-O"
    },
    "description": {
      "de": "Rucola, Gurke, Frischkäse - umgedrehte Maki mit Sesam",
      "en": "Arugula, cucumber, cream cheese - inside-out maki with sesame",
      "vi": "Rau arugula, dưa chuột, phô mai kem - maki cuộn ngược với mè"
    },
    "allergens": [],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "8 Stk.",
          "en": "8 pcs",
          "vi": "8 miếng"
        },
        "priceCents": 720,
        "allergens": []
      }
    ]
  },
  {
    "id": "U7",
    "categoryId": "inside-out",
    "name": {
      "de": "California I-O",
      "en": "California I-O",
      "vi": "California I-O"
    },
    "description": {
      "de": "Krebsfleischimitat, Avocado - umgedrehte Maki mit Sesam und Fischrogen",
      "en": "Imitation crab meat, avocado - inside-out maki with sesame and fish roe",
      "vi": "Thịt cua mô phỏng, bơ - maki cuộn ngược với mè và trứng cá"
    },
    "allergens": [],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "8 Stk.",
          "en": "8 pcs",
          "vi": "8 miếng"
        },
        "priceCents": 750,
        "allergens": []
      }
    ]
  },
  {
    "id": "U8",
    "categoryId": "inside-out",
    "name": {
      "de": "Ebi Spicy I-O",
      "en": "Ebi Spicy I-O",
      "vi": "Ebi Spicy I-O"
    },
    "description": {
      "de": "Scharfe Garnelen, Gurke, Lauch - umgedrehte Maki mit Sesam und Fischrogen",
      "en": "Spicy shrimp, cucumber, leek - inside-out maki with sesame and fish roe",
      "vi": "Tôm cay, dưa chuột, tỏi tây - maki cuộn ngược với mè và trứng cá"
    },
    "allergens": [],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "8 Stk.",
          "en": "8 pcs",
          "vi": "8 miếng"
        },
        "priceCents": 820,
        "allergens": []
      }
    ]
  },
  {
    "id": "U9",
    "categoryId": "inside-out",
    "name": {
      "de": "Sake Spicy I-O",
      "en": "Sake Spicy I-O",
      "vi": "Sake Spicy I-O"
    },
    "description": {
      "de": "Scharfer Lachs, Gurke, Lauch - umgedrehte Maki mit Sesam und Fischrogen",
      "en": "Spicy salmon, cucumber, leek - inside-out maki with sesame and fish roe",
      "vi": "Cá hồi cay, dưa chuột, tỏi tây - maki cuộn ngược với mè và trứng cá"
    },
    "allergens": [],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "8 Stk.",
          "en": "8 pcs",
          "vi": "8 miếng"
        },
        "priceCents": 820,
        "allergens": []
      }
    ]
  },
  {
    "id": "U10",
    "categoryId": "inside-out",
    "name": {
      "de": "Salmon Skin I-O",
      "en": "Salmon Skin I-O",
      "vi": "Salmon Skin I-O"
    },
    "description": {
      "de": "Lachshaut, Gurke, Aal - umgedrehte Maki mit Sesam und Fischrogen",
      "en": "Salmon skin, cucumber, eel - inside-out maki with sesame and fish roe",
      "vi": "Da cá hồi, dưa chuột, lươn - maki cuộn ngược với mè và trứng cá"
    },
    "allergens": [],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "8 Stk.",
          "en": "8 pcs",
          "vi": "8 miếng"
        },
        "priceCents": 750,
        "allergens": []
      }
    ]
  },
  {
    "id": "U11",
    "categoryId": "inside-out",
    "name": {
      "de": "Maguro Spicy I-O",
      "en": "Maguro Spicy I-O",
      "vi": "Maguro Spicy I-O"
    },
    "description": {
      "de": "Scharfer Thunfisch, Gurke, Lauch - umgedrehte Maki mit Sesam und Fischrogen",
      "en": "Spicy tuna, cucumber, leek - inside-out maki with sesame and fish roe",
      "vi": "Cá ngừ cay, dưa chuột, tỏi tây - maki cuộn ngược với mè và trứng cá"
    },
    "allergens": [],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "8 Stk.",
          "en": "8 pcs",
          "vi": "8 miếng"
        },
        "priceCents": 890,
        "allergens": []
      }
    ]
  },
  {
    "id": "U12",
    "categoryId": "inside-out",
    "name": {
      "de": "Tamago I-O",
      "en": "Tamago I-O",
      "vi": "Tamago I-O"
    },
    "description": {
      "de": "Omelett, Avocado, Sesam - umgedrehte Maki mit Sesam",
      "en": "Omelette, avocado, sesame - inside-out maki with sesame",
      "vi": "Trứng cuộn, bơ, mè - maki cuộn ngược với mè"
    },
    "allergens": [],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "8 Stk.",
          "en": "8 pcs",
          "vi": "8 miếng"
        },
        "priceCents": 720,
        "allergens": []
      }
    ]
  },
  {
    "id": "U13",
    "categoryId": "inside-out",
    "name": {
      "de": "Lachs Cooked I-O",
      "en": "Salmon Cooked I-O",
      "vi": "Cá hồi nấu chín I-O"
    },
    "description": {
      "de": "Gekochter Lachs, Mayo, Chili, Lauch, Gurke - umgedrehte Maki mit Sesam und Fischrogen",
      "en": "Cooked salmon, mayo, chili, leek, cucumber - inside-out maki with sesame and fish roe",
      "vi": "Cá hồi nấu chín, sốt mayonnaise, ớt, tỏi tây, dưa chuột - maki cuộn ngược với mè và trứng cá"
    },
    "allergens": [],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "8 Stk.",
          "en": "8 pcs",
          "vi": "8 miếng"
        },
        "priceCents": 780,
        "allergens": []
      }
    ]
  },
  {
    "id": "U14",
    "categoryId": "inside-out",
    "name": {
      "de": "Tuna Cooked I-O",
      "en": "Tuna Cooked I-O",
      "vi": "Cá ngừ nấu chín I-O"
    },
    "description": {
      "de": "Gekochter Thunfisch, Mayo, Chili, Lauch, Gurke - umgedrehte Maki mit Sesam und Fischrogen",
      "en": "Cooked tuna, mayo, chili, leek, cucumber - inside-out maki with sesame and fish roe",
      "vi": "Cá ngừ nấu chín, sốt mayonnaise, ớt, tỏi tây, dưa chuột - maki cuộn ngược với mè và trứng cá"
    },
    "allergens": [],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "8 Stk.",
          "en": "8 pcs",
          "vi": "8 miếng"
        },
        "priceCents": 780,
        "allergens": []
      }
    ]
  },
  {
    "id": "U15",
    "categoryId": "inside-out",
    "name": {
      "de": "Tori I-O",
      "en": "Tori I-O",
      "vi": "Tori I-O"
    },
    "description": {
      "de": "Mariniertes Hühnerfleisch, Gurke, Sesam, Frischkäse - umgedrehte Maki mit Sesam",
      "en": "Marinated chicken, cucumber, sesame, cream cheese - inside-out maki with sesame",
      "vi": "Thịt gà ướp, dưa chuột, mè, phô mai kem - maki cuộn ngược với mè"
    },
    "allergens": [],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "8 Stk.",
          "en": "8 pcs",
          "vi": "8 miếng"
        },
        "priceCents": 750,
        "allergens": []
      }
    ]
  },
  {
    "id": "U16",
    "categoryId": "inside-out",
    "name": {
      "de": "Lachs Rucola I-O",
      "en": "Salmon Rucola I-O",
      "vi": "Cá hồi Rucola I-O"
    },
    "description": {
      "de": "Lachs, Frischkäse, Rucola, Sesam - umgedrehte Maki mit Sesam",
      "en": "Salmon, cream cheese, arugula, sesame - inside-out maki with sesame",
      "vi": "Cá hồi, phô mai kem, rau arugula, mè - maki cuộn ngược với mè"
    },
    "allergens": [],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "8 Stk.",
          "en": "8 pcs",
          "vi": "8 miếng"
        },
        "priceCents": 820,
        "allergens": []
      }
    ]
  },
  {
    "id": "C1",
    "categoryId": "crunchy-inside-out",
    "name": {
      "de": "Sake Crunchy",
      "en": "Sake Crunchy",
      "vi": "Sake Crunchy"
    },
    "description": {
      "de": "Lachs, Avocado, Frischkäse - umhüllt mit knusprigen Tempura-Flocken, Spezialsoße und Sesam",
      "en": "Salmon, avocado, cream cheese - coated in crispy tempura flakes, special sauce and sesame",
      "vi": "Cá hồi, bơ, phô mai kem - phủ vụn tempura giòn, sốt đặc biệt và mè"
    },
    "allergens": [],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "8 Stk.",
          "en": "8 pcs",
          "vi": "8 miếng"
        },
        "priceCents": 750,
        "allergens": []
      }
    ]
  },
  {
    "id": "C2",
    "categoryId": "crunchy-inside-out",
    "name": {
      "de": "Maguro Crunchy",
      "en": "Maguro Crunchy",
      "vi": "Maguro Crunchy"
    },
    "description": {
      "de": "Scharfer Thunfisch, Lauch, Gurke - umhüllt mit knusprigen Tempura-Flocken, Spezialsoße und Sesam",
      "en": "Spicy tuna, leek, cucumber - coated in crispy tempura flakes, special sauce and sesame",
      "vi": "Cá ngừ cay, tỏi tây, dưa chuột - phủ vụn tempura giòn, sốt đặc biệt và mè"
    },
    "allergens": [],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "8 Stk.",
          "en": "8 pcs",
          "vi": "8 miếng"
        },
        "priceCents": 890,
        "allergens": []
      }
    ]
  },
  {
    "id": "C3",
    "categoryId": "crunchy-inside-out",
    "name": {
      "de": "Ebi Crunchy",
      "en": "Ebi Crunchy",
      "vi": "Ebi Crunchy"
    },
    "description": {
      "de": "Scharfe Garnelen, Lauch, Gurke - umhüllt mit knusprigen Tempura-Flocken, Spezialsoße und Sesam",
      "en": "Spicy shrimp, leek, cucumber - coated in crispy tempura flakes, special sauce and sesame",
      "vi": "Tôm cay, tỏi tây, dưa chuột - phủ vụn tempura giòn, sốt đặc biệt và mè"
    },
    "allergens": [],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "8 Stk.",
          "en": "8 pcs",
          "vi": "8 miếng"
        },
        "priceCents": 850,
        "allergens": []
      }
    ]
  },
  {
    "id": "C4",
    "categoryId": "crunchy-inside-out",
    "name": {
      "de": "Skin Crunchy",
      "en": "Skin Crunchy",
      "vi": "Skin Crunchy"
    },
    "description": {
      "de": "Gegrillte Lachshaut, Gurke, Aal - umhüllt mit knusprigen Tempura-Flocken, Spezialsoße und Sesam",
      "en": "Grilled salmon skin, cucumber, eel - coated in crispy tempura flakes, special sauce and sesame",
      "vi": "Da cá hồi nướng, dưa chuột, lươn - phủ vụn tempura giòn, sốt đặc biệt và mè"
    },
    "allergens": [],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "8 Stk.",
          "en": "8 pcs",
          "vi": "8 miếng"
        },
        "priceCents": 750,
        "allergens": []
      }
    ]
  },
  {
    "id": "C5",
    "categoryId": "crunchy-inside-out",
    "name": {
      "de": "Salmon Tempura Crunchy",
      "en": "Salmon Tempura Crunchy",
      "vi": "Salmon Tempura Crunchy"
    },
    "description": {
      "de": "Panierter Lachs, Frischkäse - umhüllt mit knusprigen Tempura-Flocken, Spezialsoße und Sesam",
      "en": "Breaded salmon, cream cheese - coated in crispy tempura flakes, special sauce and sesame",
      "vi": "Cá hồi tẩm bột chiên, phô mai kem - phủ vụn tempura giòn, sốt đặc biệt và mè"
    },
    "allergens": [],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "8 Stk.",
          "en": "8 pcs",
          "vi": "8 miếng"
        },
        "priceCents": 820,
        "allergens": []
      }
    ]
  },
  {
    "id": "C6",
    "categoryId": "crunchy-inside-out",
    "name": {
      "de": "Tuna Crunchy",
      "en": "Tuna Crunchy",
      "vi": "Tuna Crunchy"
    },
    "description": {
      "de": "Gekochter scharfer Thunfisch, Mayo, Gurke - umhüllt mit knusprigen Tempura-Flocken, Spezialsoße und Sesam",
      "en": "Cooked spicy tuna, mayo, cucumber - coated in crispy tempura flakes, special sauce and sesame",
      "vi": "Cá ngừ nấu chín cay, sốt mayonnaise, dưa chuột - phủ vụn tempura giòn, sốt đặc biệt và mè"
    },
    "allergens": [],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "8 Stk.",
          "en": "8 pcs",
          "vi": "8 miếng"
        },
        "priceCents": 820,
        "allergens": []
      }
    ]
  },
  {
    "id": "C7",
    "categoryId": "crunchy-inside-out",
    "name": {
      "de": "Tori Crunchy",
      "en": "Tori Crunchy",
      "vi": "Tori Crunchy"
    },
    "description": {
      "de": "Panierte Hühnerfleisch- und Frischkäserollen mit Gurke - umhüllt mit knusprigen Tempura-Flocken, Spezialsoße und Sesam",
      "en": "Breaded chicken and cream cheese rolls with cucumber - coated in crispy tempura flakes, special sauce and sesame",
      "vi": "Cuộn gà và phô mai kem tẩm bột chiên với dưa chuột - phủ vụn tempura giòn, sốt đặc biệt và mè"
    },
    "allergens": [],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "8 Stk.",
          "en": "8 pcs",
          "vi": "8 miếng"
        },
        "priceCents": 820,
        "allergens": []
      }
    ]
  },
  {
    "id": "Sa1",
    "categoryId": "sashimi",
    "name": {
      "de": "Sake (6 Stk.)",
      "en": "Sake (6 pcs)",
      "vi": "Sake (6 miếng)"
    },
    "description": {
      "de": "Lachs",
      "en": "Salmon",
      "vi": "Cá hồi"
    },
    "allergens": [],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "6 Stk.",
          "en": "6 pcs",
          "vi": "6 miếng"
        },
        "priceCents": 1390,
        "allergens": []
      }
    ]
  },
  {
    "id": "Sa2",
    "categoryId": "sashimi",
    "name": {
      "de": "Maguro (6 Stk.)",
      "en": "Maguro (6 pcs)",
      "vi": "Maguro (6 miếng)"
    },
    "description": {
      "de": "Thunfisch",
      "en": "Tuna",
      "vi": "Cá ngừ"
    },
    "allergens": [],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "6 Stk.",
          "en": "6 pcs",
          "vi": "6 miếng"
        },
        "priceCents": 1490,
        "allergens": []
      }
    ]
  },
  {
    "id": "Sa3",
    "categoryId": "sashimi",
    "name": {
      "de": "Sake & Maguro",
      "en": "Sake & Maguro",
      "vi": "Sake & Maguro"
    },
    "description": {
      "de": "Lachs (5 Stk.) & Thunfisch (5 Stk.)",
      "en": "Salmon (5 pcs) & tuna (5 pcs)",
      "vi": "Cá hồi (5 miếng) & cá ngừ (5 miếng)"
    },
    "allergens": [],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "Standard",
          "en": "Standard",
          "vi": "Tiêu chuẩn"
        },
        "priceCents": 1800,
        "allergens": []
      }
    ]
  },
  {
    "id": "Sa4",
    "categoryId": "sashimi",
    "name": {
      "de": "Sake Special",
      "en": "Sake Special",
      "vi": "Sake Special"
    },
    "description": {
      "de": "Angebratener Lachs mit Spezial-Soße",
      "en": "Seared salmon with special sauce",
      "vi": "Cá hồi áp chảo với sốt đặc biệt"
    },
    "allergens": [],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "6 Stk.",
          "en": "6 pcs",
          "vi": "6 miếng"
        },
        "priceCents": 1490,
        "allergens": []
      }
    ]
  },
  {
    "id": "Sa5",
    "categoryId": "sashimi",
    "name": {
      "de": "Maguro Special",
      "en": "Maguro Special",
      "vi": "Maguro Special"
    },
    "description": {
      "de": "Angebratener Thunfisch mit Spezial-Soße",
      "en": "Seared tuna with special sauce",
      "vi": "Cá ngừ áp chảo với sốt đặc biệt"
    },
    "allergens": [],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "6 Stk.",
          "en": "6 pcs",
          "vi": "6 miếng"
        },
        "priceCents": 1490,
        "allergens": []
      }
    ]
  },
  {
    "id": "N1",
    "categoryId": "nigiri",
    "name": {
      "de": "Sake",
      "en": "Sake",
      "vi": "Sake"
    },
    "description": {
      "de": "Lachs",
      "en": "Salmon",
      "vi": "Cá hồi"
    },
    "allergens": [
      "D"
    ],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "2 Stk.",
          "en": "2 pcs",
          "vi": "2 miếng"
        },
        "priceCents": 390,
        "allergens": []
      }
    ]
  },
  {
    "id": "N2",
    "categoryId": "nigiri",
    "name": {
      "de": "Maguro",
      "en": "Maguro",
      "vi": "Maguro"
    },
    "description": {
      "de": "Thunfisch",
      "en": "Tuna",
      "vi": "Cá ngừ"
    },
    "allergens": [
      "D"
    ],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "2 Stk.",
          "en": "2 pcs",
          "vi": "2 miếng"
        },
        "priceCents": 450,
        "allergens": []
      }
    ]
  },
  {
    "id": "N3",
    "categoryId": "nigiri",
    "name": {
      "de": "Amaebi",
      "en": "Amaebi",
      "vi": "Amaebi"
    },
    "description": {
      "de": "Süßwasser-Garnelen",
      "en": "Freshwater shrimp",
      "vi": "Tôm nước ngọt"
    },
    "allergens": [
      "B"
    ],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "2 Stk.",
          "en": "2 pcs",
          "vi": "2 miếng"
        },
        "priceCents": 450,
        "allergens": []
      }
    ]
  },
  {
    "id": "N4",
    "categoryId": "nigiri",
    "name": {
      "de": "Ebi",
      "en": "Ebi",
      "vi": "Ebi"
    },
    "description": {
      "de": "Garnelen",
      "en": "Shrimp",
      "vi": "Tôm"
    },
    "allergens": [
      "D"
    ],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "2 Stk.",
          "en": "2 pcs",
          "vi": "2 miếng"
        },
        "priceCents": 420,
        "allergens": []
      }
    ]
  },
  {
    "id": "N5",
    "categoryId": "nigiri",
    "name": {
      "de": "Ikura",
      "en": "Ikura",
      "vi": "Ikura"
    },
    "description": {
      "de": "Lachskaviar",
      "en": "Salmon roe",
      "vi": "Trứng cá hồi"
    },
    "allergens": [
      "D"
    ],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "2 Stk.",
          "en": "2 pcs",
          "vi": "2 miếng"
        },
        "priceCents": 450,
        "allergens": []
      }
    ]
  },
  {
    "id": "N6",
    "categoryId": "nigiri",
    "name": {
      "de": "Unagi",
      "en": "Unagi",
      "vi": "Unagi"
    },
    "description": {
      "de": "Süßwasseraal",
      "en": "Freshwater eel",
      "vi": "Lươn nước ngọt"
    },
    "allergens": [
      "D"
    ],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "2 Stk.",
          "en": "2 pcs",
          "vi": "2 miếng"
        },
        "priceCents": 450,
        "allergens": []
      }
    ]
  },
  {
    "id": "N7",
    "categoryId": "nigiri",
    "name": {
      "de": "Kani",
      "en": "Kani",
      "vi": "Kani"
    },
    "description": {
      "de": "Surimi",
      "en": "Surimi",
      "vi": "Surimi"
    },
    "allergens": [
      "A",
      "B",
      "D",
      "1",
      "2",
      "4"
    ],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "2 Stk.",
          "en": "2 pcs",
          "vi": "2 miếng"
        },
        "priceCents": 350,
        "allergens": []
      }
    ]
  },
  {
    "id": "N8",
    "categoryId": "nigiri",
    "name": {
      "de": "Tamago",
      "en": "Tamago",
      "vi": "Tamago"
    },
    "description": {
      "de": "Omelett",
      "en": "Omelette",
      "vi": "Trứng cuộn"
    },
    "allergens": [
      "C"
    ],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "2 Stk.",
          "en": "2 pcs",
          "vi": "2 miếng"
        },
        "priceCents": 350,
        "allergens": []
      }
    ]
  },
  {
    "id": "N9",
    "categoryId": "nigiri",
    "name": {
      "de": "Ika",
      "en": "Ika",
      "vi": "Ika"
    },
    "description": {
      "de": "Tintenfisch",
      "en": "Squid",
      "vi": "Mực"
    },
    "allergens": [
      "D"
    ],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "2 Stk.",
          "en": "2 pcs",
          "vi": "2 miếng"
        },
        "priceCents": 390,
        "allergens": []
      }
    ]
  },
  {
    "id": "N10",
    "categoryId": "nigiri",
    "name": {
      "de": "Inari",
      "en": "Inari",
      "vi": "Inari"
    },
    "description": {
      "de": "Tofu",
      "en": "Tofu",
      "vi": "Đậu hũ"
    },
    "allergens": [
      "F"
    ],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "2 Stk.",
          "en": "2 pcs",
          "vi": "2 miếng"
        },
        "priceCents": 350,
        "allergens": []
      }
    ]
  },
  {
    "id": "N11",
    "categoryId": "nigiri",
    "name": {
      "de": "Shiitake",
      "en": "Shiitake",
      "vi": "Shiitake"
    },
    "description": {
      "de": "Japanische Pilze",
      "en": "Japanese mushrooms",
      "vi": "Nấm Nhật"
    },
    "allergens": [
      "A",
      "D",
      "F"
    ],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "2 Stk.",
          "en": "2 pcs",
          "vi": "2 miếng"
        },
        "priceCents": 350,
        "allergens": []
      }
    ]
  },
  {
    "id": "N12",
    "categoryId": "nigiri",
    "name": {
      "de": "Avocado",
      "en": "Avocado",
      "vi": "Avocado"
    },
    "description": {
      "de": "Avocado",
      "en": "Avocado",
      "vi": "Bơ"
    },
    "allergens": [],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "2 Stk.",
          "en": "2 pcs",
          "vi": "2 miếng"
        },
        "priceCents": 320,
        "allergens": []
      }
    ]
  },
  {
    "id": "P1",
    "categoryId": "panierte-big",
    "name": {
      "de": "3S Roll",
      "en": "3S Roll",
      "vi": "3S Roll"
    },
    "description": {
      "de": "Lachs, Gurke, Avocado, Frischkäse - serviert mit Spezialsoßen und Sesam",
      "en": "Salmon, cucumber, avocado, cream cheese - served with special sauces and sesame",
      "vi": "Cá hồi, dưa chuột, bơ, phô mai kem - dùng kèm sốt đặc biệt và mè"
    },
    "allergens": [
      "A",
      "D",
      "G",
      "K"
    ],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "8 Stk.",
          "en": "8 pcs",
          "vi": "8 miếng"
        },
        "priceCents": 820,
        "allergens": []
      }
    ]
  },
  {
    "id": "P2",
    "categoryId": "panierte-big",
    "name": {
      "de": "Aiko Rolls",
      "en": "Aiko Rolls",
      "vi": "Aiko Rolls"
    },
    "description": {
      "de": "Gekochter Thunfisch, Lauch, Mayo, Chili, Gurke - serviert mit Spezialsoßen und Sesam",
      "en": "Cooked tuna, leek, mayo, chili, cucumber - served with special sauces and sesame",
      "vi": "Cá ngừ nấu chín, tỏi tây, sốt mayonnaise, ớt, dưa chuột - dùng kèm sốt đặc biệt và mè"
    },
    "allergens": [
      "A",
      "D",
      "G",
      "K"
    ],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "8 Stk.",
          "en": "8 pcs",
          "vi": "8 miếng"
        },
        "priceCents": 820,
        "allergens": []
      }
    ]
  },
  {
    "id": "P3",
    "categoryId": "panierte-big",
    "name": {
      "de": "Viet Rolls",
      "en": "Viet Rolls",
      "vi": "Viet Rolls"
    },
    "description": {
      "de": "Lachshaut, Aal, Surimi, Gurke, Frischkäse - serviert mit Spezialsoßen und Sesam",
      "en": "Salmon skin, eel, surimi, cucumber, cream cheese - served with special sauces and sesame",
      "vi": "Da cá hồi, lươn, surimi, dưa chuột, phô mai kem - dùng kèm sốt đặc biệt và mè"
    },
    "allergens": [
      "A",
      "B",
      "D",
      "G",
      "K",
      "1",
      "2",
      "4"
    ],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "8 Stk.",
          "en": "8 pcs",
          "vi": "8 miếng"
        },
        "priceCents": 820,
        "allergens": []
      }
    ]
  },
  {
    "id": "P4",
    "categoryId": "panierte-big",
    "name": {
      "de": "Fuji San Rolls",
      "en": "Fuji San Rolls",
      "vi": "Fuji San Rolls"
    },
    "description": {
      "de": "Garnelen, Gurke, Avocado, Frischkäse - serviert mit Spezialsoßen und Sesam",
      "en": "Shrimp, cucumber, avocado, cream cheese - served with special sauces and sesame",
      "vi": "Tôm, dưa chuột, bơ, phô mai kem - dùng kèm sốt đặc biệt và mè"
    },
    "allergens": [
      "A",
      "D",
      "G",
      "K"
    ],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "8 Stk.",
          "en": "8 pcs",
          "vi": "8 miếng"
        },
        "priceCents": 850,
        "allergens": []
      }
    ]
  },
  {
    "id": "P5",
    "categoryId": "panierte-big",
    "name": {
      "de": "Emilia Rolls",
      "en": "Emilia Rolls",
      "vi": "Emilia Rolls"
    },
    "description": {
      "de": "Avocado, Paprika, Gurke, Kürbis, Shiitake - serviert mit Spezialsoßen und Sesam",
      "en": "Avocado, bell pepper, cucumber, pumpkin, shiitake - served with special sauces and sesame",
      "vi": "Bơ, ớt chuông, dưa chuột, bí đỏ, nấm hương - dùng kèm sốt đặc biệt và mè"
    },
    "allergens": [
      "A",
      "K"
    ],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "8 Stk.",
          "en": "8 pcs",
          "vi": "8 miếng"
        },
        "priceCents": 790,
        "allergens": []
      }
    ]
  },
  {
    "id": "P6",
    "categoryId": "panierte-big",
    "name": {
      "de": "Yakitori Rolls",
      "en": "Yakitori Rolls",
      "vi": "Yakitori Rolls"
    },
    "description": {
      "de": "Hähnchen, Avocado, Gurke, Frischkäse - serviert mit Spezialsoßen und Sesam",
      "en": "Chicken, avocado, cucumber, cream cheese - served with special sauces and sesame",
      "vi": "Thịt gà, bơ, dưa chuột, phô mai kem - dùng kèm sốt đặc biệt và mè"
    },
    "allergens": [
      "A",
      "G",
      "K"
    ],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "8 Stk.",
          "en": "8 pcs",
          "vi": "8 miếng"
        },
        "priceCents": 820,
        "allergens": []
      }
    ]
  },
  {
    "id": "P7",
    "categoryId": "panierte-big",
    "name": {
      "de": "Anna Rolls",
      "en": "Anna Rolls",
      "vi": "Anna Rolls"
    },
    "description": {
      "de": "Gekochter Lachs, Mayo, Chili, Gurke, Avocado - serviert mit Spezialsoßen und Sesam",
      "en": "Cooked salmon, mayo, chili, cucumber, avocado - served with special sauces and sesame",
      "vi": "Cá hồi nấu chín, sốt mayonnaise, ớt, dưa chuột, bơ - dùng kèm sốt đặc biệt và mè"
    },
    "allergens": [
      "A",
      "D",
      "K"
    ],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "8 Stk.",
          "en": "8 pcs",
          "vi": "8 miếng"
        },
        "priceCents": 820,
        "allergens": []
      }
    ]
  },
  {
    "id": "Pa1",
    "categoryId": "panierte-mini",
    "name": {
      "de": "Sake Rolls",
      "en": "Sake Rolls",
      "vi": "Sake Rolls"
    },
    "description": {
      "de": "Lachs - serviert mit Spezialsoßen und Sesam",
      "en": "Salmon - served with special sauces and sesame",
      "vi": "Cá hồi - dùng kèm sốt đặc biệt và mè"
    },
    "allergens": [
      "A",
      "D",
      "G",
      "K"
    ],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "8 Stk.",
          "en": "8 pcs",
          "vi": "8 miếng"
        },
        "priceCents": 650,
        "allergens": []
      }
    ]
  },
  {
    "id": "Pa2",
    "categoryId": "panierte-mini",
    "name": {
      "de": "Ebi Rolls",
      "en": "Ebi Rolls",
      "vi": "Ebi Rolls"
    },
    "description": {
      "de": "Garnelen, Lauch, Frischkäse - serviert mit Spezialsoßen und Sesam",
      "en": "Shrimp, leek, cream cheese - served with special sauces and sesame",
      "vi": "Tôm, tỏi tây, phô mai kem - dùng kèm sốt đặc biệt và mè"
    },
    "allergens": [
      "A",
      "B",
      "G",
      "K"
    ],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "8 Stk.",
          "en": "8 pcs",
          "vi": "8 miếng"
        },
        "priceCents": 690,
        "allergens": []
      }
    ]
  },
  {
    "id": "Pa3",
    "categoryId": "panierte-mini",
    "name": {
      "de": "Spicy Rolls",
      "en": "Spicy Rolls",
      "vi": "Spicy Rolls"
    },
    "description": {
      "de": "Thunfisch, Chili, Lauch - serviert mit Spezialsoßen und Sesam",
      "en": "Tuna, chili, leek - served with special sauces and sesame",
      "vi": "Cá ngừ, ớt, tỏi tây - dùng kèm sốt đặc biệt và mè"
    },
    "allergens": [
      "A",
      "D",
      "K"
    ],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "8 Stk.",
          "en": "8 pcs",
          "vi": "8 miếng"
        },
        "priceCents": 690,
        "allergens": []
      }
    ]
  },
  {
    "id": "Pa4",
    "categoryId": "panierte-mini",
    "name": {
      "de": "Anna Rolls",
      "en": "Anna Rolls",
      "vi": "Anna Rolls"
    },
    "description": {
      "de": "Gekochter Lachs, Mayo, Chili - serviert mit Spezialsoßen und Sesam",
      "en": "Cooked salmon, mayo, chili - served with special sauces and sesame",
      "vi": "Cá hồi nấu chín, sốt mayonnaise, ớt - dùng kèm sốt đặc biệt và mè"
    },
    "allergens": [
      "A",
      "D",
      "K"
    ],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "8 Stk.",
          "en": "8 pcs",
          "vi": "8 miếng"
        },
        "priceCents": 690,
        "allergens": []
      }
    ]
  },
  {
    "id": "Pa5",
    "categoryId": "panierte-mini",
    "name": {
      "de": "Veggie Rolls",
      "en": "Veggie Rolls",
      "vi": "Veggie Rolls"
    },
    "description": {
      "de": "Shiitake, Kürbis - serviert mit Spezialsoßen und Sesam",
      "en": "Shiitake, pumpkin - served with special sauces and sesame",
      "vi": "Nấm hương, bí đỏ - dùng kèm sốt đặc biệt và mè"
    },
    "allergens": [
      "A",
      "K"
    ],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "8 Stk.",
          "en": "8 pcs",
          "vi": "8 miếng"
        },
        "priceCents": 650,
        "allergens": []
      }
    ]
  },
  {
    "id": "Pa6",
    "categoryId": "panierte-mini",
    "name": {
      "de": "Avocado Rolls",
      "en": "Avocado Rolls",
      "vi": "Avocado Rolls"
    },
    "description": {
      "de": "Avocado, Frischkäse - serviert mit Spezialsoßen und Sesam",
      "en": "Avocado, cream cheese - served with special sauces and sesame",
      "vi": "Bơ, phô mai kem - dùng kèm sốt đặc biệt và mè"
    },
    "allergens": [
      "A",
      "G",
      "K"
    ],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "8 Stk.",
          "en": "8 pcs",
          "vi": "8 miếng"
        },
        "priceCents": 650,
        "allergens": []
      }
    ]
  },
  {
    "id": "Pa7",
    "categoryId": "panierte-mini",
    "name": {
      "de": "Tori Rolls",
      "en": "Tori Rolls",
      "vi": "Tori Rolls"
    },
    "description": {
      "de": "Hähnchen, Frischkäse - serviert mit Spezialsoßen und Sesam",
      "en": "Chicken, cream cheese - served with special sauces and sesame",
      "vi": "Thịt gà, phô mai kem - dùng kèm sốt đặc biệt và mè"
    },
    "allergens": [],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "8 Stk.",
          "en": "8 pcs",
          "vi": "8 miếng"
        },
        "priceCents": 650,
        "allergens": []
      }
    ]
  },
  {
    "id": "Sp1",
    "categoryId": "special-rolls",
    "name": {
      "de": "3S Rolls",
      "en": "3S Rolls",
      "vi": "3S Rolls"
    },
    "description": {
      "de": "Avocado, Inari und Gurke - umwickelt mit Avocado",
      "en": "Avocado, inari and cucumber - wrapped in avocado",
      "vi": "Bơ, inari và dưa chuột - cuộn bọc bằng bơ"
    },
    "allergens": [
      "A",
      "C",
      "F"
    ],
    "variants": [
      {
        "id": "4pcs",
        "label": {
          "de": "4 Stk.",
          "en": "4 pcs",
          "vi": "4 miếng"
        },
        "priceCents": 650,
        "allergens": []
      },
      {
        "id": "8pcs",
        "label": {
          "de": "8 Stk.",
          "en": "8 pcs",
          "vi": "8 miếng"
        },
        "priceCents": 750,
        "allergens": []
      }
    ]
  },
  {
    "id": "Sp2",
    "categoryId": "special-rolls",
    "name": {
      "de": "Mango Thunfisch Roll",
      "en": "Mango Tuna Roll",
      "vi": "Cuộn cá ngừ xoài"
    },
    "description": {
      "de": "Gekochter Thunfisch, Mayonnaise, Lauch, Chili, Gurke - umwickelt mit Mango, serviert mit Spezialsoßen und Sesam",
      "en": "Cooked tuna, mayonnaise, leek, chili, cucumber - wrapped in mango, served with special sauces and sesame",
      "vi": "Cá ngừ nấu chín, sốt mayonnaise, tỏi tây, ớt, dưa chuột - cuộn bọc bằng xoài, dùng kèm sốt đặc biệt và mè"
    },
    "allergens": [
      "A",
      "D",
      "G"
    ],
    "variants": [
      {
        "id": "4pcs",
        "label": {
          "de": "4 Stk.",
          "en": "4 pcs",
          "vi": "4 miếng"
        },
        "priceCents": 650,
        "allergens": []
      },
      {
        "id": "8pcs",
        "label": {
          "de": "8 Stk.",
          "en": "8 pcs",
          "vi": "8 miếng"
        },
        "priceCents": 750,
        "allergens": []
      }
    ]
  },
  {
    "id": "Sp3",
    "categoryId": "special-rolls",
    "name": {
      "de": "Fire Tuna",
      "en": "Fire Tuna",
      "vi": "Fire Tuna"
    },
    "description": {
      "de": "Paniertes Gemüse, Frischkäse - umwickelt mit flambiertem Thunfisch",
      "en": "Breaded vegetables, cream cheese - wrapped in flambéed tuna",
      "vi": "Rau củ tẩm bột chiên, phô mai kem - cuộn bọc bằng cá ngừ nướng lửa"
    },
    "allergens": [
      "A",
      "D",
      "G"
    ],
    "variants": [
      {
        "id": "4pcs",
        "label": {
          "de": "4 Stk.",
          "en": "4 pcs",
          "vi": "4 miếng"
        },
        "priceCents": 650,
        "allergens": []
      },
      {
        "id": "8pcs",
        "label": {
          "de": "8 Stk.",
          "en": "8 pcs",
          "vi": "8 miếng"
        },
        "priceCents": 750,
        "allergens": []
      }
    ]
  },
  {
    "id": "Sp4",
    "categoryId": "special-rolls",
    "name": {
      "de": "Fire Salmon",
      "en": "Fire Salmon",
      "vi": "Fire Salmon"
    },
    "description": {
      "de": "Paniertes Gemüse, Frischkäse - umwickelt mit flambiertem Lachs",
      "en": "Breaded vegetables, cream cheese - wrapped in flambéed salmon",
      "vi": "Rau củ tẩm bột chiên, phô mai kem - cuộn bọc bằng cá hồi nướng lửa"
    },
    "allergens": [
      "A",
      "D",
      "G"
    ],
    "variants": [
      {
        "id": "4pcs",
        "label": {
          "de": "4 Stk.",
          "en": "4 pcs",
          "vi": "4 miếng"
        },
        "priceCents": 650,
        "allergens": []
      },
      {
        "id": "8pcs",
        "label": {
          "de": "8 Stk.",
          "en": "8 pcs",
          "vi": "8 miếng"
        },
        "priceCents": 750,
        "allergens": []
      }
    ]
  },
  {
    "id": "Sp5",
    "categoryId": "special-rolls",
    "name": {
      "de": "Tiger Rolls",
      "en": "Tiger Rolls",
      "vi": "Tiger Rolls"
    },
    "description": {
      "de": "Garnelen-Tempura und Gurke - umwickelt mit Aal, serviert mit Spezialsoßen und Sesam",
      "en": "Shrimp tempura and cucumber - wrapped in eel, served with special sauces and sesame",
      "vi": "Tempura tôm và dưa chuột - cuộn bọc bằng lươn, dùng kèm sốt đặc biệt và mè"
    },
    "allergens": [
      "A",
      "G",
      "N",
      "B"
    ],
    "variants": [
      {
        "id": "4pcs",
        "label": {
          "de": "4 Stk.",
          "en": "4 pcs",
          "vi": "4 miếng"
        },
        "priceCents": 650,
        "allergens": []
      },
      {
        "id": "8pcs",
        "label": {
          "de": "8 Stk.",
          "en": "8 pcs",
          "vi": "8 miếng"
        },
        "priceCents": 750,
        "allergens": []
      }
    ]
  },
  {
    "id": "Sp6",
    "categoryId": "special-rolls",
    "name": {
      "de": "Chicken Rolls",
      "en": "Chicken Rolls",
      "vi": "Chicken Rolls"
    },
    "description": {
      "de": "Gegrillte Hähnchenfiletstreifen, Mango und Oshinko - umwickelt mit Gurke",
      "en": "Grilled chicken fillet strips, mango and oshinko - wrapped in cucumber",
      "vi": "Thịt gà phi lê nướng cắt sợi, xoài và oshinko - cuộn bọc bằng dưa chuột"
    },
    "allergens": [
      "1",
      "2",
      "4",
      "11",
      "G"
    ],
    "variants": [
      {
        "id": "4pcs",
        "label": {
          "de": "4 Stk.",
          "en": "4 pcs",
          "vi": "4 miếng"
        },
        "priceCents": 650,
        "allergens": []
      },
      {
        "id": "8pcs",
        "label": {
          "de": "8 Stk.",
          "en": "8 pcs",
          "vi": "8 miếng"
        },
        "priceCents": 750,
        "allergens": []
      }
    ]
  },
  {
    "id": "Sp7",
    "categoryId": "special-rolls",
    "name": {
      "de": "Fire Ocean Rolls",
      "en": "Fire Ocean Rolls",
      "vi": "Fire Ocean Rolls"
    },
    "description": {
      "de": "Panierte Garnelen, Frischkäse, Gurke - umwickelt mit flambiertem Lachs und Thunfisch, serviert mit Spezialsoßen und Sesam",
      "en": "Breaded shrimp, cream cheese, cucumber - wrapped in flambéed salmon and tuna, served with special sauces and sesame",
      "vi": "Tôm tẩm bột chiên, phô mai kem, dưa chuột - cuộn bọc bằng cá hồi và cá ngừ nướng lửa, dùng kèm sốt đặc biệt và mè"
    },
    "allergens": [
      "A",
      "B",
      "G",
      "D"
    ],
    "variants": [
      {
        "id": "4pcs",
        "label": {
          "de": "4 Stk.",
          "en": "4 pcs",
          "vi": "4 miếng"
        },
        "priceCents": 650,
        "allergens": []
      },
      {
        "id": "8pcs",
        "label": {
          "de": "8 Stk.",
          "en": "8 pcs",
          "vi": "8 miếng"
        },
        "priceCents": 750,
        "allergens": []
      }
    ]
  },
  {
    "id": "Sp8",
    "categoryId": "special-rolls",
    "name": {
      "de": "Tuna Rolls",
      "en": "Tuna Rolls",
      "vi": "Tuna Rolls"
    },
    "description": {
      "de": "Gekochter Thunfisch, Mayo, Lauch, Chili, Gurke - umwickelt mit Röstzwiebel, serviert mit Spezialsoßen und Sesam",
      "en": "Cooked tuna, mayo, leek, chili, cucumber - wrapped in fried onions, served with special sauces and sesame",
      "vi": "Cá ngừ nấu chín, sốt mayonnaise, tỏi tây, ớt, dưa chuột - cuộn bọc bằng hành phi, dùng kèm sốt đặc biệt và mè"
    },
    "allergens": [
      "D",
      "G"
    ],
    "variants": [
      {
        "id": "4pcs",
        "label": {
          "de": "4 Stk.",
          "en": "4 pcs",
          "vi": "4 miếng"
        },
        "priceCents": 650,
        "allergens": []
      },
      {
        "id": "8pcs",
        "label": {
          "de": "8 Stk.",
          "en": "8 pcs",
          "vi": "8 miếng"
        },
        "priceCents": 750,
        "allergens": []
      }
    ]
  },
  {
    "id": "Sp9",
    "categoryId": "special-rolls",
    "name": {
      "de": "Philadelphia Rolls",
      "en": "Philadelphia Rolls",
      "vi": "Philadelphia Rolls"
    },
    "description": {
      "de": "Gemüse-Tempura und Frischkäse - umwickelt mit Lachs, serviert mit Spezialsoßen und Sesam",
      "en": "Vegetable tempura and cream cheese - wrapped in salmon, served with special sauces and sesame",
      "vi": "Tempura rau củ và phô mai kem - cuộn bọc bằng cá hồi, dùng kèm sốt đặc biệt và mè"
    },
    "allergens": [
      "A",
      "B",
      "D",
      "G"
    ],
    "variants": [
      {
        "id": "4pcs",
        "label": {
          "de": "4 Stk.",
          "en": "4 pcs",
          "vi": "4 miếng"
        },
        "priceCents": 650,
        "allergens": []
      },
      {
        "id": "8pcs",
        "label": {
          "de": "8 Stk.",
          "en": "8 pcs",
          "vi": "8 miếng"
        },
        "priceCents": 750,
        "allergens": []
      }
    ]
  },
  {
    "id": "Sp10",
    "categoryId": "special-rolls",
    "name": {
      "de": "Kyoto Rolls",
      "en": "Kyoto Rolls",
      "vi": "Kyoto Rolls"
    },
    "description": {
      "de": "Lachs, Avocado, Gurke, Frischkäse - umwickelt mit Avocado, serviert mit Spezialsoßen und Sesam",
      "en": "Salmon, avocado, cucumber, cream cheese - wrapped in avocado, served with special sauces and sesame",
      "vi": "Cá hồi, bơ, dưa chuột, phô mai kem - cuộn bọc bằng bơ, dùng kèm sốt đặc biệt và mè"
    },
    "allergens": [
      "C",
      "D"
    ],
    "variants": [
      {
        "id": "4pcs",
        "label": {
          "de": "4 Stk.",
          "en": "4 pcs",
          "vi": "4 miếng"
        },
        "priceCents": 650,
        "allergens": []
      },
      {
        "id": "8pcs",
        "label": {
          "de": "8 Stk.",
          "en": "8 pcs",
          "vi": "8 miếng"
        },
        "priceCents": 750,
        "allergens": []
      }
    ]
  },
  {
    "id": "Sp11",
    "categoryId": "special-rolls",
    "name": {
      "de": "Sake Alaska Rolls",
      "en": "Sake Alaska Rolls",
      "vi": "Sake Alaska Rolls"
    },
    "description": {
      "de": "Lachs, Avocado, Gurke, Frischkäse - umwickelt mit Lachs, serviert mit Spezialsoßen und Sesam",
      "en": "Salmon, avocado, cucumber, cream cheese - wrapped in salmon, served with special sauces and sesame",
      "vi": "Cá hồi, bơ, dưa chuột, phô mai kem - cuộn bọc bằng cá hồi, dùng kèm sốt đặc biệt và mè"
    },
    "allergens": [
      "B",
      "C",
      "D"
    ],
    "variants": [
      {
        "id": "4pcs",
        "label": {
          "de": "4 Stk.",
          "en": "4 pcs",
          "vi": "4 miếng"
        },
        "priceCents": 650,
        "allergens": []
      },
      {
        "id": "8pcs",
        "label": {
          "de": "8 Stk.",
          "en": "8 pcs",
          "vi": "8 miếng"
        },
        "priceCents": 750,
        "allergens": []
      }
    ]
  },
  {
    "id": "Sp12",
    "categoryId": "special-rolls",
    "name": {
      "de": "Omelette Rolls",
      "en": "Omelette Rolls",
      "vi": "Omelette Rolls"
    },
    "description": {
      "de": "Omelett, Avocado, Surimi, Frischkäse - umwickelt mit Garnelen, serviert mit Spezialsoßen und Sesam",
      "en": "Omelette, avocado, surimi, cream cheese - wrapped in shrimp, served with special sauces and sesame",
      "vi": "Trứng cuộn, bơ, surimi, phô mai kem - cuộn bọc bằng tôm, dùng kèm sốt đặc biệt và mè"
    },
    "allergens": [
      "B",
      "C"
    ],
    "variants": [
      {
        "id": "4pcs",
        "label": {
          "de": "4 Stk.",
          "en": "4 pcs",
          "vi": "4 miếng"
        },
        "priceCents": 650,
        "allergens": []
      },
      {
        "id": "8pcs",
        "label": {
          "de": "8 Stk.",
          "en": "8 pcs",
          "vi": "8 miếng"
        },
        "priceCents": 750,
        "allergens": []
      }
    ]
  },
  {
    "id": "Sp13",
    "categoryId": "special-rolls",
    "name": {
      "de": "Dragon Rolls",
      "en": "Dragon Rolls",
      "vi": "Dragon Rolls"
    },
    "description": {
      "de": "Panierte Garnelen, Frischkäse, Gurke - umwickelt mit Lachs, serviert mit Spezialsoßen und Sesam",
      "en": "Breaded shrimp, cream cheese, cucumber - wrapped in salmon, served with special sauces and sesame",
      "vi": "Tôm tẩm bột chiên, phô mai kem, dưa chuột - cuộn bọc bằng cá hồi, dùng kèm sốt đặc biệt và mè"
    },
    "allergens": [
      "A",
      "B",
      "G",
      "D"
    ],
    "variants": [
      {
        "id": "4pcs",
        "label": {
          "de": "4 Stk.",
          "en": "4 pcs",
          "vi": "4 miếng"
        },
        "priceCents": 650,
        "allergens": []
      },
      {
        "id": "8pcs",
        "label": {
          "de": "8 Stk.",
          "en": "8 pcs",
          "vi": "8 miếng"
        },
        "priceCents": 750,
        "allergens": []
      }
    ]
  },
  {
    "id": "Sp14",
    "categoryId": "special-rolls",
    "name": {
      "de": "Fuji Rolls",
      "en": "Fuji Rolls",
      "vi": "Fuji Rolls"
    },
    "description": {
      "de": "Ebi, Avocado, Gurke, Frischkäse - umwickelt mit Avocado, serviert mit Spezialsoßen und Sesam",
      "en": "Ebi, avocado, cucumber, cream cheese - wrapped in avocado, served with special sauces and sesame",
      "vi": "Ebi, bơ, dưa chuột, phô mai kem - cuộn bọc bằng bơ, dùng kèm sốt đặc biệt và mè"
    },
    "allergens": [
      "A",
      "D",
      "G"
    ],
    "variants": [
      {
        "id": "4pcs",
        "label": {
          "de": "4 Stk.",
          "en": "4 pcs",
          "vi": "4 miếng"
        },
        "priceCents": 650,
        "allergens": []
      },
      {
        "id": "8pcs",
        "label": {
          "de": "8 Stk.",
          "en": "8 pcs",
          "vi": "8 miếng"
        },
        "priceCents": 750,
        "allergens": []
      }
    ]
  },
  {
    "id": "Sp15",
    "categoryId": "special-rolls",
    "name": {
      "de": "Tempura Special Rolls",
      "en": "Tempura Special Rolls",
      "vi": "Tempura Special Rolls"
    },
    "description": {
      "de": "Panierter Lachs, Frischkäse, Gurke - umwickelt mit Garnelen, serviert mit Spezialsoßen und Sesam",
      "en": "Breaded salmon, cream cheese, cucumber - wrapped in shrimp, served with special sauces and sesame",
      "vi": "Cá hồi tẩm bột chiên, phô mai kem, dưa chuột - cuộn bọc bằng tôm, dùng kèm sốt đặc biệt và mè"
    },
    "allergens": [
      "A",
      "B",
      "G",
      "D"
    ],
    "variants": [
      {
        "id": "4pcs",
        "label": {
          "de": "4 Stk.",
          "en": "4 pcs",
          "vi": "4 miếng"
        },
        "priceCents": 650,
        "allergens": []
      },
      {
        "id": "8pcs",
        "label": {
          "de": "8 Stk.",
          "en": "8 pcs",
          "vi": "8 miếng"
        },
        "priceCents": 750,
        "allergens": []
      }
    ]
  },
  {
    "id": "Sp16",
    "categoryId": "special-rolls",
    "name": {
      "de": "Taiko Rolls",
      "en": "Taiko Rolls",
      "vi": "Taiko Rolls"
    },
    "description": {
      "de": "Garnelen, Avocado, Gurke, Frischkäse - umwickelt mit Lachs und Thunfisch",
      "en": "Shrimp, avocado, cucumber, cream cheese - wrapped in salmon and tuna",
      "vi": "Tôm, bơ, dưa chuột, phô mai kem - cuộn bọc bằng cá hồi và cá ngừ"
    },
    "allergens": [
      "A",
      "B",
      "G",
      "D"
    ],
    "variants": [
      {
        "id": "4pcs",
        "label": {
          "de": "4 Stk.",
          "en": "4 pcs",
          "vi": "4 miếng"
        },
        "priceCents": 650,
        "allergens": []
      },
      {
        "id": "8pcs",
        "label": {
          "de": "8 Stk.",
          "en": "8 pcs",
          "vi": "8 miếng"
        },
        "priceCents": 750,
        "allergens": []
      }
    ]
  },
  {
    "id": "F1",
    "categoryId": "fire-special-nigiri",
    "name": {
      "de": "Maguro Aburi",
      "en": "Maguro Aburi",
      "vi": "Maguro Aburi"
    },
    "description": {
      "de": "Thunfisch - Fliegender-Fisch-Kaviar, Sesam, Frühlingszwiebeln und Spezialsoße, flambiert",
      "en": "Tuna - flying fish roe, sesame, spring onions and special sauce, flambéed",
      "vi": "Cá ngừ - trứng cá chuồn, mè, hành lá và sốt đặc biệt, nướng lửa"
    },
    "allergens": [
      "D",
      "K"
    ],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "Standard",
          "en": "Standard",
          "vi": "Tiêu chuẩn"
        },
        "priceCents": 520,
        "allergens": []
      }
    ]
  },
  {
    "id": "F2",
    "categoryId": "fire-special-nigiri",
    "name": {
      "de": "Sake Aburi",
      "en": "Sake Aburi",
      "vi": "Sake Aburi"
    },
    "description": {
      "de": "Lachs - Fliegender-Fisch-Kaviar, Sesam, Frühlingszwiebeln und Spezialsoße, flambiert",
      "en": "Salmon - flying fish roe, sesame, spring onions and special sauce, flambéed",
      "vi": "Cá hồi - trứng cá chuồn, mè, hành lá và sốt đặc biệt, nướng lửa"
    },
    "allergens": [
      "D",
      "K"
    ],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "Standard",
          "en": "Standard",
          "vi": "Tiêu chuẩn"
        },
        "priceCents": 450,
        "allergens": []
      }
    ]
  },
  {
    "id": "F3",
    "categoryId": "fire-special-nigiri",
    "name": {
      "de": "Squid Aburi",
      "en": "Squid Aburi",
      "vi": "Squid Aburi"
    },
    "description": {
      "de": "Tintenfisch - Fliegender-Fisch-Kaviar, Sesam, Frühlingszwiebeln und Spezialsoße, flambiert",
      "en": "Squid - flying fish roe, sesame, spring onions and special sauce, flambéed",
      "vi": "Mực - trứng cá chuồn, mè, hành lá và sốt đặc biệt, nướng lửa"
    },
    "allergens": [
      "D",
      "K"
    ],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "Standard",
          "en": "Standard",
          "vi": "Tiêu chuẩn"
        },
        "priceCents": 450,
        "allergens": []
      }
    ]
  },
  {
    "id": "F4",
    "categoryId": "fire-special-nigiri",
    "name": {
      "de": "Maguro-Tatar",
      "en": "Maguro Tartare",
      "vi": "Maguro Tartare"
    },
    "description": {
      "de": "Gurkenhülle mit scharfem Thunfisch, Lauch - Fliegender-Fisch-Kaviar, Sesam, Frühlingszwiebeln und Spezialsoße, flambiert",
      "en": "Cucumber wrap with spicy tuna, leek - flying fish roe, sesame, spring onions and special sauce, flambéed",
      "vi": "Lớp bọc dưa chuột với cá ngừ cay, tỏi tây - trứng cá chuồn, mè, hành lá và sốt đặc biệt, nướng lửa"
    },
    "allergens": [
      "D",
      "K"
    ],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "Standard",
          "en": "Standard",
          "vi": "Tiêu chuẩn"
        },
        "priceCents": 490,
        "allergens": []
      }
    ]
  },
  {
    "id": "F5",
    "categoryId": "fire-special-nigiri",
    "name": {
      "de": "Salmon Rose",
      "en": "Salmon Rose",
      "vi": "Salmon Rose"
    },
    "description": {
      "de": "Flambierter gehackter Lachs, Mayonnaise, Lauch - Fliegender-Fisch-Kaviar, Sesam, Frühlingszwiebeln und Spezialsoße, flambiert",
      "en": "Flambéed chopped salmon, mayonnaise, leek - flying fish roe, sesame, spring onions and special sauce, flambéed",
      "vi": "Cá hồi băm nướng lửa, sốt mayonnaise, tỏi tây - trứng cá chuồn, mè, hành lá và sốt đặc biệt, nướng lửa"
    },
    "allergens": [
      "A",
      "G",
      "K"
    ],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "Standard",
          "en": "Standard",
          "vi": "Tiêu chuẩn"
        },
        "priceCents": 550,
        "allergens": []
      }
    ]
  },
  {
    "id": "Te1",
    "categoryId": "temaki",
    "name": {
      "de": "Maguro Temaki",
      "en": "Tuna Temaki",
      "vi": "Maguro Temaki"
    },
    "description": {
      "de": "Thunfisch, Gurken, Avocado",
      "en": "Tuna, cucumber, avocado",
      "vi": "Cá ngừ, dưa chuột, bơ"
    },
    "allergens": [],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "Standard",
          "en": "Standard",
          "vi": "Tiêu chuẩn"
        },
        "priceCents": 590,
        "allergens": []
      }
    ]
  },
  {
    "id": "Te2",
    "categoryId": "temaki",
    "name": {
      "de": "Sake Temaki",
      "en": "Salmon Temaki",
      "vi": "Sake Temaki"
    },
    "description": {
      "de": "Lachs, Avocado, Gurken",
      "en": "Salmon, avocado, cucumber",
      "vi": "Cá hồi, bơ, dưa chuột"
    },
    "allergens": [],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "Standard",
          "en": "Standard",
          "vi": "Tiêu chuẩn"
        },
        "priceCents": 490,
        "allergens": []
      }
    ]
  },
  {
    "id": "Te3",
    "categoryId": "temaki",
    "name": {
      "de": "California Temaki",
      "en": "California Temaki",
      "vi": "California Temaki"
    },
    "description": {
      "de": "Surimi, Avocado, Gurken",
      "en": "Surimi, avocado, cucumber",
      "vi": "Surimi, bơ, dưa chuột"
    },
    "allergens": [],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "Standard",
          "en": "Standard",
          "vi": "Tiêu chuẩn"
        },
        "priceCents": 460,
        "allergens": []
      }
    ]
  },
  {
    "id": "Te4",
    "categoryId": "temaki",
    "name": {
      "de": "Salmon Skin Temaki",
      "en": "Salmon Skin Temaki",
      "vi": "Salmon Skin Temaki"
    },
    "description": {
      "de": "Lachshaut, Gurke, Aal",
      "en": "Salmon skin, cucumber, eel",
      "vi": "Da cá hồi, dưa chuột, lươn"
    },
    "allergens": [],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "Standard",
          "en": "Standard",
          "vi": "Tiêu chuẩn"
        },
        "priceCents": 490,
        "allergens": []
      }
    ]
  },
  {
    "id": "Te5",
    "categoryId": "temaki",
    "name": {
      "de": "Tamago Temaki",
      "en": "Tamago Temaki",
      "vi": "Tamago Temaki"
    },
    "description": {
      "de": "Omelett, Avocado, Gurken",
      "en": "Omelette, avocado, cucumber",
      "vi": "Trứng cuộn, bơ, dưa chuột"
    },
    "allergens": [],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "Standard",
          "en": "Standard",
          "vi": "Tiêu chuẩn"
        },
        "priceCents": 460,
        "allergens": []
      }
    ]
  },
  {
    "id": "Te6",
    "categoryId": "temaki",
    "name": {
      "de": "Inari Avocado Temaki",
      "en": "Inari Avocado Temaki",
      "vi": "Inari Avocado Temaki"
    },
    "description": {
      "de": "Tofu, Gurken, Avocado",
      "en": "Tofu, cucumber, avocado",
      "vi": "Đậu hũ, dưa chuột, bơ"
    },
    "allergens": [],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "Standard",
          "en": "Standard",
          "vi": "Tiêu chuẩn"
        },
        "priceCents": 460,
        "allergens": []
      }
    ]
  }
];
