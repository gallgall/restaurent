/* Menu data extracted from docs/source/menu-source.pdf (11 pages, 10 categories).
   Price values are cents. Variant keys follow the printed menu letters.
   Temporary renames per the design spec:
   – "Leo Salat"  -> "Salat Vietnam"
   – "3S Spezial-Soße" -> "Haus-Spezial-Soße"
   – "Tufu Bowl"  -> "Tofu Bowl"
*/

(function () {
  var single = function (priceCents) {
    return [{ label: 'Standard', priceCents: priceCents }];
  };

  var v = function (key, label, priceCents) {
    return { key: key, label: label, priceCents: priceCents };
  };

  var full = function (tofuPrice) {
    return [
      v('A', 'Gebackener Tofu', tofuPrice || 990),
      v('B', 'Hähnchenbrustfilet', 1190),
      v('C', 'Gebackenes Hähnchenbrustfilet', 1190),
      v('D', 'Gegrilltes Hähnchenbrustfilet', 1290),
      v('E', 'Ente kross', 1390),
      v('G', 'Garnelen', 1290),
      v('R', 'Mariniertes Rindfleisch', 1290),
      v('H', 'Gegrillter Lachs', 1490),
      v('I', 'Gebackener Seitan mit Sesam', 1290)
    ];
  };

  var salads = function () {
    return [
      v('A', 'Gebackener Tofu', 790),
      v('B', 'Hähnchenbrustfilet', 890),
      v('C', 'Mariniertes Rindfleisch', 890),
      v('D', 'Garnelen', 890)
    ];
  };

  window.MENU_DATA = {
    categories: [
      {
        id: 'vorspeisen',
        name: 'Vorspeisen',
        vi: 'Khai vị',
        items: [
          {
            id: '1',
            num: '1',
            name: 'Mini Spring Roll (5 Stk.)',
            desc: 'Gebackene Mini-Frühlingsrollen, serviert mit Chili-Hähnchen-Soße.',
            variants: single(390)
          },
          {
            id: '2',
            num: '2',
            name: 'Nem Hà Nội (2 Stk.)',
            desc: 'Gold-gebackene Frühlingsrollen, gefüllt mit Garnelen, Hähnchenfleisch, Pilzen, Glasnudeln und Gemüse, dazu ein frischer Salat und Limetten-Chili-Soße.',
            variants: single(490)
          },
          {
            id: '3',
            num: '3',
            name: 'Sommerrollen',
            desc: 'Reisfadennudeln und Gemüse, frisch gerollt.',
            variants: [
              v('A', 'Tofu (2 Stk.)', 450),
              v('B', 'Hähnchen (2 Stk.)', 450),
              v('C', 'Garnelen (2 Stk.)', 490)
            ]
          },
          {
            id: '4',
            num: '4',
            name: 'Edamame',
            desc: 'Japanische Bohnen, leicht gekocht und mit Meersalz serviert.',
            variants: single(420)
          },
          {
            id: '5',
            num: '5',
            name: 'Algen-Salat',
            desc: 'Seetang-Salat, garniert mit Sesam.',
            variants: single(450)
          },
          {
            id: '6',
            num: '6',
            name: 'Khoai Lang Chien',
            desc: 'Süßkartoffeln.',
            variants: single(490)
          },
          {
            id: '7',
            num: '7',
            name: 'Wantan Chien (5 Stk.)',
            desc: 'Knusprig gebackener Wonton-Teig mit Huhn und Garnelen, serviert mit Chili-Hähnchen-Soße.',
            variants: single(490)
          },
          {
            id: '8',
            num: '8',
            name: 'Yakitori (2 Stk.)',
            desc: 'Gegrillte Hähnchenspieße, serviert mit Teriyaki-Soße.',
            variants: single(490)
          },
          {
            id: '9',
            num: '9',
            name: 'Japan Gyoza (4 Stk.)',
            desc: 'Gebackene Teigtaschen, wahlweise mit Fleisch oder Gemüse.',
            variants: [v('A', 'Fleisch', 450), v('B', 'Veggie', 390)]
          }
        ]
      },
      {
        id: 'salate',
        name: 'Salate',
        vi: 'Gỏi',
        items: [
          {
            id: '30',
            num: '30',
            name: 'Mix Sashimi',
            desc: 'Frischer Fisch (Lachs, Thunfisch, Garnelen, Surimi) auf einem raffinierten Frühlingssalat mit hausgemachtem Dressing, Unagi-Soße, Avocado und Sesam.',
            variants: single(1190)
          },
          {
            id: '31',
            num: '31',
            name: 'Mango-Salat',
            desc: 'Saison-Salat mit Mango, Erdnüssen, Röstzwiebeln, Kräutern und hausgemachtem Limetten-Dressing.',
            variants: salads()
          },
          {
            id: '32',
            num: '32',
            name: 'Salat Vietnam',
            desc: 'Saison-Salat mit Avocado, Gurke, Kirschtomaten, Erdnüssen, Röstzwiebeln, Kräutern und hausgemachtem Limetten-Dressing.',
            variants: salads()
          },
          {
            id: '33',
            num: '33',
            name: 'Salmon Love',
            desc: 'Gegrilltes Lachsfilet auf Frühlingssalat, mit hausgemachtem Dressing, Unagi-Soße, frischen Kräutern, gerösteten Erdnüssen, Röstzwiebeln und Limetten-Chili-Dressing.',
            variants: single(1090)
          }
        ]
      },
      {
        id: 'suppen',
        name: 'Suppen',
        vi: 'Súp',
        items: [
          {
            id: '40',
            num: '40',
            name: 'Miso Suppe',
            desc: 'Japanischer Tofu mit Seetang und Frühlingszwiebeln.',
            variants: single(350)
          },
          {
            id: '41',
            num: '41',
            name: 'Sake Suppe',
            desc: 'Lachssuppe mit Dill, Seetang und Frühlingszwiebeln.',
            variants: single(390)
          },
          {
            id: '42',
            num: '42',
            name: 'Ebi Soup',
            desc: 'Garnelen, Champignons, Zwiebeln, Pak Choi und Koriander.',
            variants: single(490)
          },
          {
            id: '43',
            num: '43',
            name: 'Sua Dua Dau',
            desc: 'Kokosmilch, Tofu, Champignons, Tomaten, Zwiebeln und Koriander.',
            variants: single(450)
          },
          {
            id: '44',
            num: '44',
            name: 'Sua Dua Tom',
            desc: 'Kokosmilch, Garnelen, Champignons, Tomaten, Zwiebeln und Koriander.',
            variants: single(490)
          },
          {
            id: '45',
            num: '45',
            name: 'Sua Dua Ga',
            desc: 'Kokosmilch, Hühnerfleisch, Champignons, Tomaten, Zwiebeln und Koriander.',
            variants: single(490)
          },
          {
            id: '46',
            num: '46',
            name: 'Wan-Tan-Suppe',
            desc: 'Garnelen, Hühnerfleisch, Champignons, Zwiebeln, Pak Choi und Koriander.',
            variants: single(490)
          },
          {
            id: '47',
            num: '47',
            name: 'Sauer-Scharf-Suppe',
            desc: 'Sauer-scharf abgeschmeckt und mit frischen Zutaten zubereitet.',
            variants: single(490)
          }
        ]
      },
      {
        id: 'teriyaki',
        name: 'Teriyaki',
        vi: 'Teriyaki',
        items: [
          {
            id: '50',
            num: '50',
            name: 'Sake Teriyaki',
            desc: 'Japanisches gegrilltes Lachsgericht, serviert mit Gemüse und Reis.',
            variants: single(1590)
          },
          {
            id: '51',
            num: '51',
            name: 'Tuna Teriyaki',
            desc: 'Japanisches gegrilltes Thunfischgericht, serviert mit Gemüse und Reis.',
            variants: single(1690)
          },
          {
            id: '52',
            num: '52',
            name: 'Tori Teriyaki',
            desc: 'Japanisches gegrilltes Hähnchengericht, serviert mit Gemüse und Reis.',
            variants: single(1390)
          },
          {
            id: '53',
            num: '53',
            name: 'Ebi Teriyaki',
            desc: 'Japanisches gegrilltes Garnelengericht, serviert mit Gemüse und Reis.',
            variants: single(1490)
          },
          {
            id: '54',
            num: '54',
            name: 'Squid Teriyaki',
            desc: 'Japanisches gegrilltes Tintenfischgericht, serviert mit Gemüse und Reis.',
            variants: single(1490)
          },
          {
            id: '55',
            num: '55',
            name: 'Duck Teriyaki',
            desc: 'Japanisches gegrilltes Entengericht, serviert mit Gemüse und Reis.',
            variants: single(1590)
          }
        ]
      },
      {
        id: 'poke-bowl',
        name: 'Poke Bowl',
        vi: 'Poke Bowl',
        intro: 'Unterlegt mit Reis, Cocktailsauce, Avocado, Salat, Gurken, Mango, hausgemachtem Kimchi nach Art des Hauses und Edamame. Verfeinert mit hausgemachter Soße – wahlweise mit:',
        items: [
          {
            id: '60',
            num: '60',
            name: 'Tofu Bowl',
            desc: 'Gebackener Tofu mit Sesam.',
            variants: single(1090)
          },
          {
            id: '61',
            num: '61',
            name: 'Seitan Bowl',
            desc: 'Gebackener Seitan (vegan) mit Sesam.',
            variants: single(1190)
          },
          {
            id: '62',
            num: '62',
            name: 'Sake Bowl',
            desc: 'Lachs mit Sesam.',
            variants: single(1290)
          },
          {
            id: '63',
            num: '63',
            name: 'Tori Bowl',
            desc: 'Gebackenes Huhn mit Sesam.',
            variants: single(1190)
          },
          {
            id: '64',
            num: '64',
            name: 'Bowl Grill',
            desc: 'Gegrillter Lachs und Thunfisch mit Sesam.',
            variants: single(1390)
          },
          {
            id: '65',
            num: '65',
            name: 'Ebi Bowl',
            desc: 'Gebackene Garnelen mit Sesam.',
            variants: single(1290)
          }
        ]
      },
      {
        id: 'wok-gerichte',
        name: 'Wok-Gerichte mit Reis',
        vi: 'Món xào',
        items: [
          {
            id: '70',
            num: '70',
            name: 'Roter Curry',
            desc: 'Kokosmilch, rotes Curry, verschiedenes Gemüse und Reis.',
            variants: full()
          },
          {
            id: '71',
            num: '71',
            name: 'Erdnuss',
            desc: 'Cremige Kokosmilch-Erdnuss-Soße, verschiedenes Gemüse und Reis.',
            variants: full()
          },
          {
            id: '72',
            num: '72',
            name: 'Mango-Curry',
            desc: 'Feinwürzige Mango-Curry-Soße, verschiedenes Gemüse und Reis.',
            variants: full()
          },
          {
            id: '73',
            num: '73',
            name: 'Avocado Curry',
            desc: 'Cremige Kokosmilch-Soße, grünes Curry, verschiedenes Gemüse und Duftreis.',
            variants: full()
          },
          {
            id: '74',
            num: '74',
            name: 'Good Curry',
            desc: 'Cremige Kokosmilch-Soße, Ingwer-Curry, verschiedenes Gemüse und Duftreis.',
            variants: full()
          },
          {
            id: '75',
            num: '75',
            name: 'Haus-Spezial-Soße',
            desc: 'Frisches vietnamesisches Gemüse, pikante Soße und Knoblauch mit Duftreis.',
            variants: full(1090)
          },
          {
            id: '76',
            num: '76',
            name: 'Süß-saure Soße',
            desc: 'Fruchtige Süß-saure Soße mit frischer Ananas, Orange, Paprika und grünen Erbsen.',
            variants: full()
          }
        ]
      },
      {
        id: 'nudelsuppen',
        name: 'Nudelsuppen',
        vi: 'Món nước',
        items: [
          {
            id: '77',
            num: '77',
            name: 'Phở',
            desc: 'Traditionelle vietnamesische Suppe mit Bandnudeln, frischem Ingwer und Kräutern.',
            variants: [
              v('A', 'Gebackener Tofu', 990),
              v('B', 'Hähnchenbrustfilet', 1190),
              v('C', 'Mariniertes Rindfleisch', 1290)
            ]
          },
          {
            id: '78',
            num: '78',
            name: 'Japanische Nudelsuppe',
            desc: 'Japanische Nudeln, Hühnerbrühe, Gemüse und Kräuter.',
            variants: full()
          }
        ]
      },
      {
        id: 'nudelsalate',
        name: 'Nudelsalate',
        vi: 'Bún',
        items: [
          {
            id: '79',
            num: '79',
            name: 'Pho Tron',
            desc: 'Reisbandnudeln in Kokosmilch, rotem Curry, Salat, Erdnüssen, Röstzwiebeln und Kräutern.',
            variants: full()
          },
          {
            id: '80',
            num: '80',
            name: 'Udon Coco',
            desc: 'Japanische Nudeln in Kokosmilch, Masaman-Curry, Salat, Erdnüssen, Röstzwiebeln und Kräutern.',
            variants: full()
          },
          {
            id: '81',
            num: '81',
            name: 'Bún Bò Nam Bộ',
            desc: 'Typisch süd-vietnamesische Esskultur mit dünnen Reisbandnudeln, frischem Salat, Röstzwiebeln, Kräutern und hausgemachtem Limetten-Dressing.',
            variants: [
              v('A', 'Gebackener Tofu', 990),
              v('B', 'Hähnchenbrustfilet', 1190),
              v('C', 'Mariniertes Rindfleisch', 1290),
              v('D', 'Nem Hà Nội (3 Stk.)', 1190)
            ]
          }
        ]
      },
      {
        id: 'gebratene-nudeln',
        name: 'Gebratene Nudeln',
        vi: 'Mì xào',
        items: [
          {
            id: '82',
            num: '82',
            name: 'Udon Yaki',
            desc: 'Udon-Nudeln im heißen Wok mit Ei und frischem Gemüse gebraten, verfeinert mit vietnamesischen Kräutern, Erdnüssen und Röstzwiebeln.',
            variants: full()
          },
          {
            id: '83',
            num: '83',
            name: 'Pho Xao',
            desc: 'Gebratene Reisbandnudeln mit Ei, Pak Choi, Porree, Möhren, Sojasprossen und Tamarinden-Soße, verfeinert mit Röstzwiebeln und Erdnüssen.',
            variants: full()
          },
          {
            id: '84',
            num: '84',
            name: 'Gebratene Nudeln',
            desc: 'Gebratene Eiernudeln (Weizen) mit Ei, Porree, Chinakohl, Möhren und Sojasprossen.',
            variants: full()
          }
        ]
      },
      {
        id: 'gebratener-reis',
        name: 'Gebratener Reis',
        vi: 'Cơm rang',
        items: [
          {
            id: '86',
            num: '86',
            name: 'Com Rang',
            desc: 'Gebratener Reis mit Eier-Omelette, frischem Gemüse, Erbsen, Bohnen, Karotten, Mais und Zwiebeln.',
            variants: full()
          }
        ]
      }
    ]
  };
})();
