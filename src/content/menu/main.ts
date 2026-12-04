import type { MenuCategory, MenuItem } from "@/content/types";

export const mainCategories: MenuCategory[] = [
  {
    "id": "vorspeisen",
    "group": "kitchen",
    "name": {
      "de": "Vorspeisen",
      "en": "Starters",
      "vi": "Khai vị"
    },
    "order": 1
  },
  {
    "id": "salate",
    "group": "kitchen",
    "name": {
      "de": "Salate",
      "en": "Salads",
      "vi": "Gỏi"
    },
    "order": 2
  },
  {
    "id": "suppen",
    "group": "kitchen",
    "name": {
      "de": "Suppen",
      "en": "Soups",
      "vi": "Súp"
    },
    "order": 3
  },
  {
    "id": "teriyaki",
    "group": "kitchen",
    "name": {
      "de": "Teriyaki",
      "en": "Teriyaki",
      "vi": "Teriyaki"
    },
    "order": 4
  },
  {
    "id": "poke-bowl",
    "group": "kitchen",
    "name": {
      "de": "Poke Bowl",
      "en": "Poke Bowl",
      "vi": "Poke Bowl"
    },
    "order": 5
  },
  {
    "id": "wok-gerichte",
    "group": "kitchen",
    "name": {
      "de": "Wok-Gerichte mit Reis",
      "en": "Wok Dishes with Rice",
      "vi": "Món xào với cơm"
    },
    "order": 6
  },
  {
    "id": "nudelsuppen",
    "group": "kitchen",
    "name": {
      "de": "Nudelsuppen",
      "en": "Noodle Soups",
      "vi": "Súp mì"
    },
    "order": 7
  },
  {
    "id": "nudelsalate",
    "group": "kitchen",
    "name": {
      "de": "Nudelsalate",
      "en": "Noodle Salads",
      "vi": "Bún"
    },
    "order": 8
  },
  {
    "id": "gebratene-nudeln",
    "group": "kitchen",
    "name": {
      "de": "Gebratene Nudeln",
      "en": "Fried Noodles",
      "vi": "Mì xào"
    },
    "order": 9
  },
  {
    "id": "gebratener-reis",
    "group": "kitchen",
    "name": {
      "de": "Gebratener Reis",
      "en": "Fried Rice",
      "vi": "Cơm rang"
    },
    "order": 10
  }
];

export const mainMenu: MenuItem[] = [
  {
    "id": "1",
    "categoryId": "vorspeisen",
    "name": {
      "de": "Mini Spring Roll (5 Stk.)",
      "en": "Mini Spring Rolls (5 pcs)",
      "vi": "Chả giò mini (5 cuốn)"
    },
    "description": {
      "de": "Gebackene Mini-Frühlingsrollen, serviert mit Chili-Hähnchen-Soße.",
      "en": "Fried mini spring rolls served with sweet chilli chicken sauce.",
      "vi": "Chả giò mini chiên giòn, dùng kèm sốt tương ớt gà."
    },
    "allergens": [
      "A",
      "E",
      "F",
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
        "priceCents": 390,
        "allergens": []
      }
    ]
  },
  {
    "id": "2",
    "categoryId": "vorspeisen",
    "name": {
      "de": "Nem Hà Nội (2 Stk.)",
      "en": "Nem Ha Noi (2 pcs)",
      "vi": "Nem Hà Nội (2 cuốn)"
    },
    "description": {
      "de": "Goldgebackene Frühlingsrollen, gefüllt mit Garnelen, Hähnchenfleisch, Pilzen, Glasnudeln und Gemüse, dazu ein frischer Salat und Limetten-Chili-Soße.",
      "en": "Golden fried spring rolls filled with prawns, chicken, mushrooms, glass noodles and vegetables, served with a fresh salad and lime-chilli sauce.",
      "vi": "Chả giò chiên vàng nhân tôm, thịt gà, nấm, miến và rau củ, dùng kèm salad tươi và sốt chanh ớt."
    },
    "allergens": [
      "A",
      "B",
      "D"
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
    "id": "3",
    "categoryId": "vorspeisen",
    "name": {
      "de": "Sommerrollen",
      "en": "Summer Rolls",
      "vi": "Gỏi cuốn"
    },
    "description": {
      "de": "Reisfadennudeln und Gemüse.",
      "en": "Rice vermicelli and vegetables.",
      "vi": "Bún gạo và rau củ."
    },
    "allergens": [],
    "variants": [
      {
        "id": "A",
        "label": {
          "de": "Tofu (2 Stk.)",
          "en": "Tofu (2 pcs)",
          "vi": "Đậu phụ (2 cuốn)"
        },
        "priceCents": 450,
        "allergens": [
          "E",
          "F"
        ]
      },
      {
        "id": "B",
        "label": {
          "de": "Hähnchen (2 Stk.)",
          "en": "Chicken (2 pcs)",
          "vi": "Gà (2 cuốn)"
        },
        "priceCents": 450,
        "allergens": [
          "E"
        ]
      },
      {
        "id": "C",
        "label": {
          "de": "Garnelen (2 Stk.)",
          "en": "Prawns (2 pcs)",
          "vi": "Tôm (2 cuốn)"
        },
        "priceCents": 490,
        "allergens": [
          "A",
          "E"
        ]
      }
    ]
  },
  {
    "id": "4",
    "categoryId": "vorspeisen",
    "name": {
      "de": "Edamame",
      "en": "Edamame",
      "vi": "Đậu nành Nhật"
    },
    "description": {
      "de": "Japanische Bohnen, leicht gekocht und perfekt gesalzen.",
      "en": "Japanese soy beans, lightly cooked and perfectly salted.",
      "vi": "Đậu nành Nhật luộc sơ, nêm muối vừa vị."
    },
    "allergens": [
      "M"
    ],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "Standard",
          "en": "Standard",
          "vi": "Tiêu chuẩn"
        },
        "priceCents": 420,
        "allergens": []
      }
    ]
  },
  {
    "id": "5",
    "categoryId": "vorspeisen",
    "name": {
      "de": "Algen-Salat",
      "en": "Seaweed Salad",
      "vi": "Salad rong biển"
    },
    "description": {
      "de": "Seetang-Salat, garniert mit Sesam.",
      "en": "Seaweed salad garnished with sesame.",
      "vi": "Salad rong biển rắc mè."
    },
    "allergens": [
      "A",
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
    "id": "6",
    "categoryId": "vorspeisen",
    "name": {
      "de": "Khoai Lang Chien",
      "en": "Fried Sweet Potatoes",
      "vi": "Khoai lang chiên"
    },
    "description": {
      "de": "Süßkartoffeln.",
      "en": "Sweet potatoes.",
      "vi": "Khoai lang chiên."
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
    "id": "7",
    "categoryId": "vorspeisen",
    "name": {
      "de": "Wantan Chien (5 Stk.)",
      "en": "Fried Wontons (5 pcs)",
      "vi": "Hoành thánh chiên (5 cái)"
    },
    "description": {
      "de": "Wonton-Teig knusprig gebacken mit Huhn und Garnelen, serviert mit Chili-Hähnchen-Soße.",
      "en": "Crispy fried wonton wrappers filled with chicken and prawns, served with chilli chicken sauce.",
      "vi": "Hoành thánh chiên giòn nhân gà và tôm, dùng kèm sốt tương ớt gà."
    },
    "allergens": [
      "A",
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
        "priceCents": 490,
        "allergens": []
      }
    ]
  },
  {
    "id": "8",
    "categoryId": "vorspeisen",
    "name": {
      "de": "Yakitori (2 Stk.)",
      "en": "Yakitori (2 pcs)",
      "vi": "Yakitori (2 xiên)"
    },
    "description": {
      "de": "Gegrillte Hähnchenspieße, serviert mit Teriyaki-Soße.",
      "en": "Grilled chicken skewers served with teriyaki sauce.",
      "vi": "Xiên gà nướng, dùng kèm sốt teriyaki."
    },
    "allergens": [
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
        "priceCents": 490,
        "allergens": []
      }
    ]
  },
  {
    "id": "9",
    "categoryId": "vorspeisen",
    "name": {
      "de": "Japan Gyoza (4 Stk.)",
      "en": "Japanese Gyoza (4 pcs)",
      "vi": "Gyoza Nhật (4 cái)"
    },
    "description": {
      "de": "Gebackene Teigtaschen, wahlweise mit Fleisch oder Gemüse.",
      "en": "Fried dumplings, choice of meat or vegetables.",
      "vi": "Bánh xếp chiên, chọn nhân thịt hoặc rau."
    },
    "allergens": [],
    "variants": [
      {
        "id": "A",
        "label": {
          "de": "Fleisch",
          "en": "Meat",
          "vi": "Thịt"
        },
        "priceCents": 450,
        "allergens": [
          "B"
        ]
      },
      {
        "id": "B",
        "label": {
          "de": "Veggie",
          "en": "Veggie",
          "vi": "Rau củ"
        },
        "priceCents": 390,
        "allergens": [
          "A"
        ]
      }
    ]
  },
  {
    "id": "30",
    "categoryId": "salate",
    "name": {
      "de": "Mix Sashimi",
      "en": "Mix Sashimi",
      "vi": "Sashimi thập cẩm"
    },
    "description": {
      "de": "Frischer Fisch (Lachs, Thunfisch, Garnelen, Surimi) auf einem raffinierten Frühlingssalat mit hausgemachtem Dressing, Unagi-Soße, Avocado und Sesam.",
      "en": "Fresh fish (salmon, tuna, prawns, surimi) on a refined spring salad with homemade dressing, unagi sauce, avocado and sesame.",
      "vi": "Cá tươi (cá hồi, cá ngừ, tôm, surimi) trên salad rau tươi với sốt tự làm, sốt unagi, bơ và mè."
    },
    "allergens": [
      "D",
      "E",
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
        "priceCents": 1190,
        "allergens": []
      }
    ]
  },
  {
    "id": "31",
    "categoryId": "salate",
    "name": {
      "de": "Mango-Salat",
      "en": "Mango Salad",
      "vi": "Salad xoài"
    },
    "description": {
      "de": "Saisonsalat mit Mango, Erdnüssen, Röstzwiebeln, Kräutern und hausgemachtem Limetten-Dressing.",
      "en": "Seasonal salad with mango, peanuts, crispy fried onions, herbs and homemade lime dressing.",
      "vi": "Salad theo mùa với xoài, đậu phộng, hành phi, rau thơm và sốt chanh tự làm."
    },
    "allergens": [
      "E",
      "F"
    ],
    "variants": [
      {
        "id": "A",
        "label": {
          "de": "Gebackener Tofu",
          "en": "Fried tofu",
          "vi": "Đậu phụ chiên"
        },
        "priceCents": 790,
        "allergens": []
      },
      {
        "id": "B",
        "label": {
          "de": "Hähnchenbrustfilet",
          "en": "Chicken breast fillet",
          "vi": "Ức gà"
        },
        "priceCents": 890,
        "allergens": []
      },
      {
        "id": "C",
        "label": {
          "de": "Marinierter Rindfleisch",
          "en": "Marinated beef",
          "vi": "Bò ướp"
        },
        "priceCents": 890,
        "allergens": []
      },
      {
        "id": "D",
        "label": {
          "de": "Garnelen",
          "en": "Prawns",
          "vi": "Tôm"
        },
        "priceCents": 890,
        "allergens": []
      }
    ]
  },
  {
    "id": "32",
    "categoryId": "salate",
    "name": {
      "de": "3S Salat",
      "en": "3S Salad",
      "vi": "Salad 3S"
    },
    "description": {
      "de": "Saisonsalat mit Avocado, Gurke, Kirschtomaten, Erdnüssen, Röstzwiebeln, Kräutern und hausgemachtem Limetten-Dressing.",
      "en": "Seasonal salad with avocado, cucumber, cherry tomatoes, peanuts, crispy fried onions, herbs and homemade lime dressing.",
      "vi": "Salad theo mùa với bơ, dưa leo, cà chua bi, đậu phộng, hành phi, rau thơm và sốt chanh tự làm."
    },
    "allergens": [
      "F"
    ],
    "variants": [
      {
        "id": "A",
        "label": {
          "de": "Gebackener Tofu",
          "en": "Fried tofu",
          "vi": "Đậu phụ chiên"
        },
        "priceCents": 790,
        "allergens": []
      },
      {
        "id": "B",
        "label": {
          "de": "Hähnchenbrustfilet",
          "en": "Chicken breast fillet",
          "vi": "Ức gà"
        },
        "priceCents": 890,
        "allergens": []
      },
      {
        "id": "C",
        "label": {
          "de": "Marinierter Rindfleisch",
          "en": "Marinated beef",
          "vi": "Bò ướp"
        },
        "priceCents": 890,
        "allergens": []
      },
      {
        "id": "D",
        "label": {
          "de": "Garnelen",
          "en": "Prawns",
          "vi": "Tôm"
        },
        "priceCents": 890,
        "allergens": []
      }
    ]
  },
  {
    "id": "33",
    "categoryId": "salate",
    "name": {
      "de": "Salmon Love",
      "en": "Salmon Love",
      "vi": "Salmon Love"
    },
    "description": {
      "de": "Gegrilltes Lachsfilet auf Frühlingssalat mit hausgemachtem Dressing, garniert mit Unagi-Soße, frischen Kräutern, gerösteten Erdnüssen und Röstzwiebeln, abgerundet mit Limetten-Chili-Dressing.",
      "en": "Grilled salmon fillet on a spring salad with homemade dressing, garnished with unagi sauce, fresh herbs, roasted peanuts and crispy fried onions, finished with lime-chilli dressing.",
      "vi": "Cá hồi nướng trên salad rau tươi với sốt tự làm, sốt unagi, rau thơm, đậu phộng rang, hành phi và sốt chanh ớt."
    },
    "allergens": [
      "D"
    ],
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
    "id": "40",
    "categoryId": "suppen",
    "name": {
      "de": "Miso Suppe",
      "en": "Miso Soup",
      "vi": "Súp miso"
    },
    "description": {
      "de": "Japanischer Tofu mit Seetang und Frühlingszwiebeln.",
      "en": "Japanese tofu with seaweed and spring onions.",
      "vi": "Đậu phụ Nhật với rong biển và hành lá."
    },
    "allergens": [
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
        "priceCents": 350,
        "allergens": []
      }
    ]
  },
  {
    "id": "41",
    "categoryId": "suppen",
    "name": {
      "de": "Sake Suppe",
      "en": "Salmon Soup",
      "vi": "Súp cá hồi"
    },
    "description": {
      "de": "Lachssuppe mit Dill, Seetang und Frühlingszwiebeln.",
      "en": "Salmon soup with dill, seaweed and spring onions.",
      "vi": "Súp cá hồi với thì là, rong biển và hành lá."
    },
    "allergens": [
      "D"
    ],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "Standard",
          "en": "Standard",
          "vi": "Tiêu chuẩn"
        },
        "priceCents": 390,
        "allergens": []
      }
    ]
  },
  {
    "id": "42",
    "categoryId": "suppen",
    "name": {
      "de": "Ebi Soup",
      "en": "Prawn Soup",
      "vi": "Súp tôm"
    },
    "description": {
      "de": "Garnelen, Champignons, Zwiebeln, Pak Choi und Koriander.",
      "en": "Prawns, mushrooms, onions, pak choi and coriander.",
      "vi": "Tôm, nấm, hành, cải thìa và ngò rí."
    },
    "allergens": [
      "B",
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
    "id": "43",
    "categoryId": "suppen",
    "name": {
      "de": "Sua Dua Dau",
      "en": "Coconut Milk Tofu Soup",
      "vi": "Sữa dừa đậu"
    },
    "description": {
      "de": "Kokosmilch, Tofu, Champignons, Tomaten, Zwiebeln und Koriander.",
      "en": "Coconut milk, tofu, mushrooms, tomatoes, onions and coriander.",
      "vi": "Nước cốt dừa, đậu phụ, nấm, cà chua, hành và ngò rí."
    },
    "allergens": [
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
        "priceCents": 450,
        "allergens": []
      }
    ]
  },
  {
    "id": "44",
    "categoryId": "suppen",
    "name": {
      "de": "Sua Dua Tom",
      "en": "Coconut Milk Prawn Soup",
      "vi": "Sữa dừa tôm"
    },
    "description": {
      "de": "Kokosmilch, Garnelen, Champignons, Tomaten, Zwiebeln und Koriander.",
      "en": "Coconut milk, prawns, mushrooms, tomatoes, onions and coriander.",
      "vi": "Nước cốt dừa, tôm, nấm, cà chua, hành và ngò rí."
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
        "priceCents": 490,
        "allergens": []
      }
    ]
  },
  {
    "id": "45",
    "categoryId": "suppen",
    "name": {
      "de": "Sua Dua Ga",
      "en": "Coconut Milk Chicken Soup",
      "vi": "Sữa dừa gà"
    },
    "description": {
      "de": "Kokosmilch, Hühnerfleisch, Champignons, Tomaten, Zwiebeln und Koriander.",
      "en": "Coconut milk, chicken, mushrooms, tomatoes, onions and coriander.",
      "vi": "Nước cốt dừa, thịt gà, nấm, cà chua, hành và ngò rí."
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
        "priceCents": 490,
        "allergens": []
      }
    ]
  },
  {
    "id": "46",
    "categoryId": "suppen",
    "name": {
      "de": "Wan-Tan-Suppe",
      "en": "Wonton Soup",
      "vi": "Súp hoành thánh"
    },
    "description": {
      "de": "Garnelen, Hühnerfleisch, Champignons, Zwiebeln, Pak Choi und Koriander.",
      "en": "Prawns, chicken, mushrooms, onions, pak choi and coriander.",
      "vi": "Tôm, thịt gà, nấm, hành, cải thìa và ngò rí."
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
        "priceCents": 490,
        "allergens": []
      }
    ]
  },
  {
    "id": "47",
    "categoryId": "suppen",
    "name": {
      "de": "Sauer-Scharf-Suppe",
      "en": "Hot and Sour Soup",
      "vi": "Súp chua cay"
    },
    "description": {
      "de": "Mit frischen Zutaten zubereitet.",
      "en": "Prepared with fresh ingredients.",
      "vi": "Chế biến với nguyên liệu tươi."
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
    "id": "50",
    "categoryId": "teriyaki",
    "name": {
      "de": "Sake Teriyaki",
      "en": "Salmon Teriyaki",
      "vi": "Cá hồi teriyaki"
    },
    "description": {
      "de": "Japanisches gegrilltes Lachsgericht, serviert mit Gemüse und Reis.",
      "en": "Japanese grilled salmon dish served with vegetables and rice.",
      "vi": "Món cá hồi nướng kiểu Nhật, dùng kèm rau củ và cơm."
    },
    "allergens": [
      "D",
      "F",
      "M"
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
    "id": "51",
    "categoryId": "teriyaki",
    "name": {
      "de": "Tuna Teriyaki",
      "en": "Tuna Teriyaki",
      "vi": "Cá ngừ teriyaki"
    },
    "description": {
      "de": "Japanisches gegrilltes Thunfischgericht, serviert mit Gemüse und Reis.",
      "en": "Japanese grilled tuna dish served with vegetables and rice.",
      "vi": "Món cá ngừ nướng kiểu Nhật, dùng kèm rau củ và cơm."
    },
    "allergens": [
      "D",
      "F",
      "M"
    ],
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
    "id": "52",
    "categoryId": "teriyaki",
    "name": {
      "de": "Tori Teriyaki",
      "en": "Chicken Teriyaki",
      "vi": "Gà teriyaki"
    },
    "description": {
      "de": "Japanisches gegrilltes Hähnchengericht, serviert mit Gemüse und Reis.",
      "en": "Japanese grilled chicken dish served with vegetables and rice.",
      "vi": "Món gà nướng kiểu Nhật, dùng kèm rau củ và cơm."
    },
    "allergens": [
      "F",
      "M"
    ],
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
    "id": "53",
    "categoryId": "teriyaki",
    "name": {
      "de": "Ebi Teriyaki",
      "en": "Prawn Teriyaki",
      "vi": "Tôm teriyaki"
    },
    "description": {
      "de": "Japanisches gegrilltes Garnelengericht, serviert mit Gemüse und Reis.",
      "en": "Japanese grilled prawn dish served with vegetables and rice.",
      "vi": "Món tôm nướng kiểu Nhật, dùng kèm rau củ và cơm."
    },
    "allergens": [
      "B",
      "F",
      "M"
    ],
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
    "id": "54",
    "categoryId": "teriyaki",
    "name": {
      "de": "Squid Teriyaki",
      "en": "Squid Teriyaki",
      "vi": "Mực teriyaki"
    },
    "description": {
      "de": "Japanisches gegrilltes Tintenfischgericht, serviert mit Gemüse und Reis.",
      "en": "Japanese grilled squid dish served with vegetables and rice.",
      "vi": "Món mực nướng kiểu Nhật, dùng kèm rau củ và cơm."
    },
    "allergens": [
      "D",
      "F",
      "M"
    ],
    "variants": [
      {
        "id": "standard",
        "label": {
          "de": "Standard",
          "en": "Standard",
          "vi": "Tiêu chuẩn"
        },
        "priceCents": 1290,
        "allergens": []
      }
    ]
  },
  {
    "id": "55",
    "categoryId": "teriyaki",
    "name": {
      "de": "Duck Teriyaki",
      "en": "Duck Teriyaki",
      "vi": "Vịt teriyaki"
    },
    "description": {
      "de": "Japanisches gegrilltes Entengericht, serviert mit Gemüse und Reis.",
      "en": "Japanese grilled duck dish served with vegetables and rice.",
      "vi": "Món vịt nướng kiểu Nhật, dùng kèm rau củ và cơm."
    },
    "allergens": [
      "A",
      "F",
      "M"
    ],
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
    "id": "60",
    "categoryId": "poke-bowl",
    "name": {
      "de": "Tofu Bowl",
      "en": "Tofu Bowl",
      "vi": "Tô đậu phụ"
    },
    "description": {
      "de": "Gebackener Tofu mit Sesam.",
      "en": "Fried tofu with sesame.",
      "vi": "Đậu phụ chiên với mè."
    },
    "allergens": [
      "F",
      "K",
      "G"
    ],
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
    "id": "61",
    "categoryId": "poke-bowl",
    "name": {
      "de": "Seitan Bowl",
      "en": "Seitan Bowl",
      "vi": "Tô seitan"
    },
    "description": {
      "de": "Gebackener Seitan (vegan) mit Sesam.",
      "en": "Fried seitan (vegan) with sesame.",
      "vi": "Seitan chiên (thuần chay) với mè."
    },
    "allergens": [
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
        "priceCents": 1190,
        "allergens": []
      }
    ]
  },
  {
    "id": "62",
    "categoryId": "poke-bowl",
    "name": {
      "de": "Sake Bowl",
      "en": "Salmon Bowl",
      "vi": "Tô cá hồi"
    },
    "description": {
      "de": "Lachs mit Sesam.",
      "en": "Salmon with sesame.",
      "vi": "Cá hồi với mè."
    },
    "allergens": [
      "D",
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
        "priceCents": 1290,
        "allergens": []
      }
    ]
  },
  {
    "id": "63",
    "categoryId": "poke-bowl",
    "name": {
      "de": "Tori Bowl",
      "en": "Chicken Bowl",
      "vi": "Tô gà"
    },
    "description": {
      "de": "Gebackenes Huhn mit Sesam.",
      "en": "Fried chicken with sesame.",
      "vi": "Gà chiên với mè."
    },
    "allergens": [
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
        "priceCents": 1190,
        "allergens": []
      }
    ]
  },
  {
    "id": "64",
    "categoryId": "poke-bowl",
    "name": {
      "de": "Bowl Grill",
      "en": "Grill Bowl",
      "vi": "Tô nướng"
    },
    "description": {
      "de": "Gegrillter Lachs und Thunfisch mit Sesam.",
      "en": "Grilled salmon and tuna with sesame.",
      "vi": "Cá hồi và cá ngừ nướng với mè."
    },
    "allergens": [
      "D",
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
        "priceCents": 1390,
        "allergens": []
      }
    ]
  },
  {
    "id": "65",
    "categoryId": "poke-bowl",
    "name": {
      "de": "Ebi Bowl",
      "en": "Prawn Bowl",
      "vi": "Tô tôm"
    },
    "description": {
      "de": "Gebackene Ebi mit Sesam.",
      "en": "Fried prawns with sesame.",
      "vi": "Tôm chiên với mè."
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
        "priceCents": 1190,
        "allergens": []
      }
    ]
  },
  {
    "id": "70",
    "categoryId": "wok-gerichte",
    "name": {
      "de": "Roter Curry",
      "en": "Red Curry",
      "vi": "Cà ri đỏ"
    },
    "description": {
      "de": "Kokosmilch, rotes Curry, verschiedenes Gemüse und Reis.",
      "en": "Coconut milk, red curry, mixed vegetables and rice.",
      "vi": "Nước cốt dừa, cà ri đỏ, nhiều loại rau củ và cơm."
    },
    "allergens": [
      "A",
      "D",
      "N",
      "I"
    ],
    "variants": [
      {
        "id": "A",
        "label": {
          "de": "Gebackener Tofu",
          "en": "Fried tofu",
          "vi": "Đậu phụ chiên"
        },
        "priceCents": 990,
        "allergens": []
      },
      {
        "id": "B",
        "label": {
          "de": "Hähnchenbrustfilet",
          "en": "Chicken breast fillet",
          "vi": "Ức gà"
        },
        "priceCents": 1090,
        "allergens": []
      },
      {
        "id": "C",
        "label": {
          "de": "Gebackenes Hähnchenbrustfilet",
          "en": "Breaded chicken breast fillet",
          "vi": "Ức gà tẩm bột chiên"
        },
        "priceCents": 1090,
        "allergens": []
      },
      {
        "id": "D",
        "label": {
          "de": "Gegrilltes Hähnchen-Brustfilet",
          "en": "Grilled chicken breast fillet",
          "vi": "Ức gà nướng"
        },
        "priceCents": 1290,
        "allergens": []
      },
      {
        "id": "E",
        "label": {
          "de": "Ente kross",
          "en": "Crispy duck",
          "vi": "Vịt quay giòn"
        },
        "priceCents": 1190,
        "allergens": []
      },
      {
        "id": "G",
        "label": {
          "de": "Garnelen",
          "en": "Prawns",
          "vi": "Tôm"
        },
        "priceCents": 1190,
        "allergens": []
      },
      {
        "id": "R",
        "label": {
          "de": "Marinierter Rindfleisch",
          "en": "Marinated beef",
          "vi": "Bò ướp"
        },
        "priceCents": 1190,
        "allergens": []
      },
      {
        "id": "H",
        "label": {
          "de": "Gegrillter Lachs",
          "en": "Grilled salmon",
          "vi": "Cá hồi nướng"
        },
        "priceCents": 1490,
        "allergens": []
      },
      {
        "id": "I",
        "label": {
          "de": "Gebackener Seitan mit Sesam",
          "en": "Breaded seitan with sesame",
          "vi": "Seitan chiên mè"
        },
        "priceCents": 1090,
        "allergens": []
      }
    ]
  },
  {
    "id": "71",
    "categoryId": "wok-gerichte",
    "name": {
      "de": "Erdnuss",
      "en": "Peanut Curry",
      "vi": "Sốt đậu phộng"
    },
    "description": {
      "de": "Cremige Kokosmilch-Erdnuss-Soße, verschiedenes Gemüse und Reis.",
      "en": "Creamy coconut-peanut sauce, mixed vegetables and rice.",
      "vi": "Sốt đậu phộng cốt dừa béo ngậy, nhiều loại rau củ và cơm."
    },
    "allergens": [
      "A",
      "D",
      "H",
      "N"
    ],
    "variants": [
      {
        "id": "A",
        "label": {
          "de": "Gebackener Tofu",
          "en": "Fried tofu",
          "vi": "Đậu phụ chiên"
        },
        "priceCents": 990,
        "allergens": []
      },
      {
        "id": "B",
        "label": {
          "de": "Hähnchenbrustfilet",
          "en": "Chicken breast fillet",
          "vi": "Ức gà"
        },
        "priceCents": 1090,
        "allergens": []
      },
      {
        "id": "C",
        "label": {
          "de": "Gebackenes Hähnchenbrustfilet",
          "en": "Breaded chicken breast fillet",
          "vi": "Ức gà tẩm bột chiên"
        },
        "priceCents": 1090,
        "allergens": []
      },
      {
        "id": "D",
        "label": {
          "de": "Gegrilltes Hähnchen-Brustfilet",
          "en": "Grilled chicken breast fillet",
          "vi": "Ức gà nướng"
        },
        "priceCents": 1290,
        "allergens": []
      },
      {
        "id": "E",
        "label": {
          "de": "Ente kross",
          "en": "Crispy duck",
          "vi": "Vịt quay giòn"
        },
        "priceCents": 1190,
        "allergens": []
      },
      {
        "id": "G",
        "label": {
          "de": "Garnelen",
          "en": "Prawns",
          "vi": "Tôm"
        },
        "priceCents": 1190,
        "allergens": []
      },
      {
        "id": "R",
        "label": {
          "de": "Marinierter Rindfleisch",
          "en": "Marinated beef",
          "vi": "Bò ướp"
        },
        "priceCents": 1190,
        "allergens": []
      },
      {
        "id": "H",
        "label": {
          "de": "Gegrillter Lachs",
          "en": "Grilled salmon",
          "vi": "Cá hồi nướng"
        },
        "priceCents": 1490,
        "allergens": []
      },
      {
        "id": "I",
        "label": {
          "de": "Gebackener Seitan mit Sesam",
          "en": "Breaded seitan with sesame",
          "vi": "Seitan chiên mè"
        },
        "priceCents": 1090,
        "allergens": []
      }
    ]
  },
  {
    "id": "72",
    "categoryId": "wok-gerichte",
    "name": {
      "de": "Mango-Curry",
      "en": "Mango Curry",
      "vi": "Cà ri xoài"
    },
    "description": {
      "de": "Feinwürzige Mango-Curry-Soße, verschiedenes Gemüse und Reis.",
      "en": "Mildly spiced mango curry sauce, mixed vegetables and rice.",
      "vi": "Sốt cà ri xoài thơm nhẹ, nhiều loại rau củ và cơm."
    },
    "allergens": [
      "A",
      "D",
      "N",
      "I"
    ],
    "variants": [
      {
        "id": "A",
        "label": {
          "de": "Gebackener Tofu",
          "en": "Fried tofu",
          "vi": "Đậu phụ chiên"
        },
        "priceCents": 990,
        "allergens": []
      },
      {
        "id": "B",
        "label": {
          "de": "Hähnchenbrustfilet",
          "en": "Chicken breast fillet",
          "vi": "Ức gà"
        },
        "priceCents": 1090,
        "allergens": []
      },
      {
        "id": "C",
        "label": {
          "de": "Gebackenes Hähnchenbrustfilet",
          "en": "Breaded chicken breast fillet",
          "vi": "Ức gà tẩm bột chiên"
        },
        "priceCents": 1090,
        "allergens": []
      },
      {
        "id": "D",
        "label": {
          "de": "Gegrilltes Hähnchen-Brustfilet",
          "en": "Grilled chicken breast fillet",
          "vi": "Ức gà nướng"
        },
        "priceCents": 1290,
        "allergens": []
      },
      {
        "id": "E",
        "label": {
          "de": "Ente kross",
          "en": "Crispy duck",
          "vi": "Vịt quay giòn"
        },
        "priceCents": 1190,
        "allergens": []
      },
      {
        "id": "G",
        "label": {
          "de": "Garnelen",
          "en": "Prawns",
          "vi": "Tôm"
        },
        "priceCents": 1190,
        "allergens": []
      },
      {
        "id": "R",
        "label": {
          "de": "Marinierter Rindfleisch",
          "en": "Marinated beef",
          "vi": "Bò ướp"
        },
        "priceCents": 1190,
        "allergens": []
      },
      {
        "id": "H",
        "label": {
          "de": "Gegrillter Lachs",
          "en": "Grilled salmon",
          "vi": "Cá hồi nướng"
        },
        "priceCents": 1490,
        "allergens": []
      },
      {
        "id": "I",
        "label": {
          "de": "Gebackener Seitan mit Sesam",
          "en": "Breaded seitan with sesame",
          "vi": "Seitan chiên mè"
        },
        "priceCents": 1090,
        "allergens": []
      }
    ]
  },
  {
    "id": "73",
    "categoryId": "wok-gerichte",
    "name": {
      "de": "Avocado Curry",
      "en": "Avocado Curry",
      "vi": "Cà ri bơ"
    },
    "description": {
      "de": "Cremige Kokosmilch-Soße, grünes Curry, verschiedenes Gemüse und Duftreis.",
      "en": "Creamy coconut sauce, green curry, mixed vegetables and fragrant rice.",
      "vi": "Sốt cốt dừa béo, cà ri xanh, nhiều loại rau củ và cơm thơm."
    },
    "allergens": [
      "A",
      "D",
      "N",
      "I"
    ],
    "variants": [
      {
        "id": "A",
        "label": {
          "de": "Gebackener Tofu",
          "en": "Fried tofu",
          "vi": "Đậu phụ chiên"
        },
        "priceCents": 990,
        "allergens": []
      },
      {
        "id": "B",
        "label": {
          "de": "Hähnchenbrustfilet",
          "en": "Chicken breast fillet",
          "vi": "Ức gà"
        },
        "priceCents": 1090,
        "allergens": []
      },
      {
        "id": "C",
        "label": {
          "de": "Gebackenes Hähnchenbrustfilet",
          "en": "Breaded chicken breast fillet",
          "vi": "Ức gà tẩm bột chiên"
        },
        "priceCents": 1090,
        "allergens": []
      },
      {
        "id": "D",
        "label": {
          "de": "Gegrilltes Hähnchen-Brustfilet",
          "en": "Grilled chicken breast fillet",
          "vi": "Ức gà nướng"
        },
        "priceCents": 1290,
        "allergens": []
      },
      {
        "id": "E",
        "label": {
          "de": "Ente kross",
          "en": "Crispy duck",
          "vi": "Vịt quay giòn"
        },
        "priceCents": 1190,
        "allergens": []
      },
      {
        "id": "G",
        "label": {
          "de": "Garnelen",
          "en": "Prawns",
          "vi": "Tôm"
        },
        "priceCents": 1190,
        "allergens": []
      },
      {
        "id": "R",
        "label": {
          "de": "Marinierter Rindfleisch",
          "en": "Marinated beef",
          "vi": "Bò ướp"
        },
        "priceCents": 1190,
        "allergens": []
      },
      {
        "id": "H",
        "label": {
          "de": "Gegrillter Lachs",
          "en": "Grilled salmon",
          "vi": "Cá hồi nướng"
        },
        "priceCents": 1490,
        "allergens": []
      },
      {
        "id": "I",
        "label": {
          "de": "Gebackener Seitan mit Sesam",
          "en": "Breaded seitan with sesame",
          "vi": "Seitan chiên mè"
        },
        "priceCents": 1090,
        "allergens": []
      }
    ]
  },
  {
    "id": "74",
    "categoryId": "wok-gerichte",
    "name": {
      "de": "Good Curry",
      "en": "Good Curry",
      "vi": "Cà ri Good"
    },
    "description": {
      "de": "Cremige Kokosmilch-Soße, Ingwer-Curry, verschiedenes Gemüse und Duftreis.",
      "en": "Creamy coconut sauce, ginger curry, mixed vegetables and fragrant rice.",
      "vi": "Sốt cốt dừa béo, cà ri gừng, nhiều loại rau củ và cơm thơm."
    },
    "allergens": [
      "A",
      "D",
      "N",
      "I"
    ],
    "variants": [
      {
        "id": "A",
        "label": {
          "de": "Gebackener Tofu",
          "en": "Fried tofu",
          "vi": "Đậu phụ chiên"
        },
        "priceCents": 990,
        "allergens": []
      },
      {
        "id": "B",
        "label": {
          "de": "Hähnchenbrustfilet",
          "en": "Chicken breast fillet",
          "vi": "Ức gà"
        },
        "priceCents": 1090,
        "allergens": []
      },
      {
        "id": "C",
        "label": {
          "de": "Gebackenes Hähnchenbrustfilet",
          "en": "Breaded chicken breast fillet",
          "vi": "Ức gà tẩm bột chiên"
        },
        "priceCents": 1090,
        "allergens": []
      },
      {
        "id": "D",
        "label": {
          "de": "Gegrilltes Hähnchen-Brustfilet",
          "en": "Grilled chicken breast fillet",
          "vi": "Ức gà nướng"
        },
        "priceCents": 1290,
        "allergens": []
      },
      {
        "id": "E",
        "label": {
          "de": "Ente kross",
          "en": "Crispy duck",
          "vi": "Vịt quay giòn"
        },
        "priceCents": 1190,
        "allergens": []
      },
      {
        "id": "G",
        "label": {
          "de": "Garnelen",
          "en": "Prawns",
          "vi": "Tôm"
        },
        "priceCents": 1190,
        "allergens": []
      },
      {
        "id": "R",
        "label": {
          "de": "Marinierter Rindfleisch",
          "en": "Marinated beef",
          "vi": "Bò ướp"
        },
        "priceCents": 1190,
        "allergens": []
      },
      {
        "id": "H",
        "label": {
          "de": "Gegrillter Lachs",
          "en": "Grilled salmon",
          "vi": "Cá hồi nướng"
        },
        "priceCents": 1490,
        "allergens": []
      },
      {
        "id": "I",
        "label": {
          "de": "Gebackener Seitan mit Sesam",
          "en": "Breaded seitan with sesame",
          "vi": "Seitan chiên mè"
        },
        "priceCents": 1090,
        "allergens": []
      }
    ]
  },
  {
    "id": "75",
    "categoryId": "wok-gerichte",
    "name": {
      "de": "3S Spezial-Soße",
      "en": "3S Special Sauce",
      "vi": "Sốt đặc biệt 3S"
    },
    "description": {
      "de": "Frisches vietnamesisches Gemüse, pikante Soße und Knoblauch mit Duftreis.",
      "en": "Fresh Vietnamese vegetables, spicy sauce and garlic with fragrant rice.",
      "vi": "Rau củ Việt Nam tươi, sốt cay, tỏi và cơm thơm."
    },
    "allergens": [
      "A",
      "F"
    ],
    "variants": [
      {
        "id": "A",
        "label": {
          "de": "Gebackener Tofu",
          "en": "Fried tofu",
          "vi": "Đậu phụ chiên"
        },
        "priceCents": 990,
        "allergens": []
      },
      {
        "id": "B",
        "label": {
          "de": "Hähnchenbrustfilet",
          "en": "Chicken breast fillet",
          "vi": "Ức gà"
        },
        "priceCents": 1090,
        "allergens": []
      },
      {
        "id": "C",
        "label": {
          "de": "Gebackenes Hähnchenbrustfilet",
          "en": "Breaded chicken breast fillet",
          "vi": "Ức gà tẩm bột chiên"
        },
        "priceCents": 1090,
        "allergens": []
      },
      {
        "id": "D",
        "label": {
          "de": "Gegrilltes Hähnchen-Brustfilet",
          "en": "Grilled chicken breast fillet",
          "vi": "Ức gà nướng"
        },
        "priceCents": 1290,
        "allergens": []
      },
      {
        "id": "E",
        "label": {
          "de": "Ente kross",
          "en": "Crispy duck",
          "vi": "Vịt quay giòn"
        },
        "priceCents": 1190,
        "allergens": []
      },
      {
        "id": "G",
        "label": {
          "de": "Garnelen",
          "en": "Prawns",
          "vi": "Tôm"
        },
        "priceCents": 1190,
        "allergens": []
      },
      {
        "id": "R",
        "label": {
          "de": "Marinierter Rindfleisch",
          "en": "Marinated beef",
          "vi": "Bò ướp"
        },
        "priceCents": 1190,
        "allergens": []
      },
      {
        "id": "H",
        "label": {
          "de": "Gegrillter Lachs",
          "en": "Grilled salmon",
          "vi": "Cá hồi nướng"
        },
        "priceCents": 1490,
        "allergens": []
      },
      {
        "id": "I",
        "label": {
          "de": "Gebackener Seitan mit Sesam",
          "en": "Breaded seitan with sesame",
          "vi": "Seitan chiên mè"
        },
        "priceCents": 1090,
        "allergens": []
      }
    ]
  },
  {
    "id": "76",
    "categoryId": "wok-gerichte",
    "name": {
      "de": "Süß-saure Soße",
      "en": "Sweet and Sour Sauce",
      "vi": "Sốt chua ngọt"
    },
    "description": {
      "de": "Fruchtige Süß-saure Soße, zubereitet mit frischer Ananas und Orange sowie Paprika und grünen Erbsen.",
      "en": "Fruity sweet and sour sauce made with fresh pineapple and orange, bell peppers and green peas.",
      "vi": "Sốt chua ngọt trái cây, nấu với dứa tươi, cam, ớt chuông và đậu Hà Lan."
    },
    "allergens": [
      "K"
    ],
    "variants": [
      {
        "id": "A",
        "label": {
          "de": "Gebackener Tofu",
          "en": "Fried tofu",
          "vi": "Đậu phụ chiên"
        },
        "priceCents": 990,
        "allergens": []
      },
      {
        "id": "B",
        "label": {
          "de": "Hähnchenbrustfilet",
          "en": "Chicken breast fillet",
          "vi": "Ức gà"
        },
        "priceCents": 1090,
        "allergens": []
      },
      {
        "id": "C",
        "label": {
          "de": "Gebackenes Hähnchenbrustfilet",
          "en": "Breaded chicken breast fillet",
          "vi": "Ức gà tẩm bột chiên"
        },
        "priceCents": 1090,
        "allergens": []
      },
      {
        "id": "D",
        "label": {
          "de": "Gegrilltes Hähnchen-Brustfilet",
          "en": "Grilled chicken breast fillet",
          "vi": "Ức gà nướng"
        },
        "priceCents": 1290,
        "allergens": []
      },
      {
        "id": "E",
        "label": {
          "de": "Ente kross",
          "en": "Crispy duck",
          "vi": "Vịt quay giòn"
        },
        "priceCents": 1190,
        "allergens": []
      },
      {
        "id": "G",
        "label": {
          "de": "Garnelen",
          "en": "Prawns",
          "vi": "Tôm"
        },
        "priceCents": 1190,
        "allergens": []
      },
      {
        "id": "R",
        "label": {
          "de": "Marinierter Rindfleisch",
          "en": "Marinated beef",
          "vi": "Bò ướp"
        },
        "priceCents": 1190,
        "allergens": []
      },
      {
        "id": "H",
        "label": {
          "de": "Gegrillter Lachs",
          "en": "Grilled salmon",
          "vi": "Cá hồi nướng"
        },
        "priceCents": 1490,
        "allergens": []
      },
      {
        "id": "I",
        "label": {
          "de": "Gebackener Seitan mit Sesam",
          "en": "Breaded seitan with sesame",
          "vi": "Seitan chiên mè"
        },
        "priceCents": 1090,
        "allergens": []
      }
    ]
  },
  {
    "id": "77",
    "categoryId": "nudelsuppen",
    "name": {
      "de": "Phở",
      "en": "Pho",
      "vi": "Phở"
    },
    "description": {
      "de": "Traditionelle vietnamesische Suppe mit Bandnudeln, frischem Ingwer und Kräutern.",
      "en": "Traditional Vietnamese soup with rice noodles, fresh ginger and herbs.",
      "vi": "Súp Việt Nam truyền thống với bánh phở, gừng tươi và rau thơm."
    },
    "allergens": [
      "B",
      "F"
    ],
    "variants": [
      {
        "id": "A",
        "label": {
          "de": "Gebackener Tofu",
          "en": "Fried tofu",
          "vi": "Đậu phụ chiên"
        },
        "priceCents": 990,
        "allergens": []
      },
      {
        "id": "B",
        "label": {
          "de": "Hähnchenbrustfilet",
          "en": "Chicken breast fillet",
          "vi": "Ức gà"
        },
        "priceCents": 1190,
        "allergens": []
      },
      {
        "id": "C",
        "label": {
          "de": "Marinierter Rindfleisch",
          "en": "Marinated beef",
          "vi": "Bò ướp"
        },
        "priceCents": 1190,
        "allergens": []
      }
    ]
  },
  {
    "id": "78",
    "categoryId": "nudelsuppen",
    "name": {
      "de": "Japanische Nudelsuppe",
      "en": "Japanese Noodle Soup",
      "vi": "Súp mì Nhật"
    },
    "description": {
      "de": "Japanische Nudeln, Hühnerbrühe, Gemüse und Kräuter.",
      "en": "Japanese noodles, chicken broth, vegetables and herbs.",
      "vi": "Mì Nhật, nước dùng gà, rau củ và rau thơm."
    },
    "allergens": [
      "B",
      "G"
    ],
    "variants": [
      {
        "id": "A",
        "label": {
          "de": "Gebackener Tofu",
          "en": "Fried tofu",
          "vi": "Đậu phụ chiên"
        },
        "priceCents": 1190,
        "allergens": []
      },
      {
        "id": "B",
        "label": {
          "de": "Hähnchenbrustfilet",
          "en": "Chicken breast fillet",
          "vi": "Ức gà"
        },
        "priceCents": 1290,
        "allergens": []
      },
      {
        "id": "C",
        "label": {
          "de": "Gebackenes Hähnchenbrustfilet",
          "en": "Breaded chicken breast fillet",
          "vi": "Ức gà tẩm bột chiên"
        },
        "priceCents": 1290,
        "allergens": []
      },
      {
        "id": "D",
        "label": {
          "de": "Gegrilltes Hähnchen-Brustfilet",
          "en": "Grilled chicken breast fillet",
          "vi": "Ức gà nướng"
        },
        "priceCents": 1350,
        "allergens": []
      },
      {
        "id": "E",
        "label": {
          "de": "Ente kross",
          "en": "Crispy duck",
          "vi": "Vịt quay giòn"
        },
        "priceCents": 1350,
        "allergens": []
      },
      {
        "id": "G",
        "label": {
          "de": "Garnelen",
          "en": "Prawns",
          "vi": "Tôm"
        },
        "priceCents": 1290,
        "allergens": []
      },
      {
        "id": "R",
        "label": {
          "de": "Marinierter Rindfleisch",
          "en": "Marinated beef",
          "vi": "Bò ướp"
        },
        "priceCents": 1350,
        "allergens": []
      },
      {
        "id": "H",
        "label": {
          "de": "Gegrillter Lachs",
          "en": "Grilled salmon",
          "vi": "Cá hồi nướng"
        },
        "priceCents": 1490,
        "allergens": []
      },
      {
        "id": "I",
        "label": {
          "de": "Gebackener Seitan mit Sesam",
          "en": "Breaded seitan with sesame",
          "vi": "Seitan chiên mè"
        },
        "priceCents": 1290,
        "allergens": []
      }
    ]
  },
  {
    "id": "79",
    "categoryId": "nudelsalate",
    "name": {
      "de": "Pho Tron",
      "en": "Pho Tron",
      "vi": "Phở trộn"
    },
    "description": {
      "de": "Reisbandnudeln in Kokosmilch, rotem Curry, Salat, Erdnüssen, Röstzwiebeln und Kräutern.",
      "en": "Rice noodles in coconut milk with red curry, salad, peanuts, crispy fried onions and herbs.",
      "vi": "Bánh phở với nước cốt dừa, cà ri đỏ, rau sống, đậu phộng, hành phi và rau thơm."
    },
    "allergens": [
      "A",
      "B"
    ],
    "variants": [
      {
        "id": "A",
        "label": {
          "de": "Gebackener Tofu",
          "en": "Fried tofu",
          "vi": "Đậu phụ chiên"
        },
        "priceCents": 1190,
        "allergens": []
      },
      {
        "id": "B",
        "label": {
          "de": "Hähnchenbrustfilet",
          "en": "Chicken breast fillet",
          "vi": "Ức gà"
        },
        "priceCents": 1290,
        "allergens": []
      },
      {
        "id": "C",
        "label": {
          "de": "Gebackenes Hähnchenbrustfilet",
          "en": "Breaded chicken breast fillet",
          "vi": "Ức gà tẩm bột chiên"
        },
        "priceCents": 1290,
        "allergens": []
      },
      {
        "id": "D",
        "label": {
          "de": "Gegrilltes Hähnchen-Brustfilet",
          "en": "Grilled chicken breast fillet",
          "vi": "Ức gà nướng"
        },
        "priceCents": 1350,
        "allergens": []
      },
      {
        "id": "E",
        "label": {
          "de": "Ente kross",
          "en": "Crispy duck",
          "vi": "Vịt quay giòn"
        },
        "priceCents": 1350,
        "allergens": []
      },
      {
        "id": "G",
        "label": {
          "de": "Garnelen",
          "en": "Prawns",
          "vi": "Tôm"
        },
        "priceCents": 1290,
        "allergens": []
      },
      {
        "id": "R",
        "label": {
          "de": "Marinierter Rindfleisch",
          "en": "Marinated beef",
          "vi": "Bò ướp"
        },
        "priceCents": 1350,
        "allergens": []
      },
      {
        "id": "H",
        "label": {
          "de": "Gegrillter Lachs",
          "en": "Grilled salmon",
          "vi": "Cá hồi nướng"
        },
        "priceCents": 1490,
        "allergens": []
      },
      {
        "id": "I",
        "label": {
          "de": "Gebackener Seitan mit Sesam",
          "en": "Breaded seitan with sesame",
          "vi": "Seitan chiên mè"
        },
        "priceCents": 1290,
        "allergens": []
      }
    ]
  },
  {
    "id": "80",
    "categoryId": "nudelsalate",
    "name": {
      "de": "Udon Coco",
      "en": "Udon Coco",
      "vi": "Udon cốt dừa"
    },
    "description": {
      "de": "Japanische Nudeln in Kokosmilch, Masaman-Curry, Salat, Erdnüssen, Röstzwiebeln und Kräutern.",
      "en": "Japanese udon noodles in coconut milk with massaman curry, salad, peanuts, crispy fried onions and herbs.",
      "vi": "Mì udon Nhật trong nước cốt dừa, cà ri masaman, rau sống, đậu phộng, hành phi và rau thơm."
    },
    "allergens": [
      "D",
      "N"
    ],
    "variants": [
      {
        "id": "A",
        "label": {
          "de": "Gebackener Tofu",
          "en": "Fried tofu",
          "vi": "Đậu phụ chiên"
        },
        "priceCents": 1190,
        "allergens": []
      },
      {
        "id": "B",
        "label": {
          "de": "Hähnchenbrustfilet",
          "en": "Chicken breast fillet",
          "vi": "Ức gà"
        },
        "priceCents": 1290,
        "allergens": []
      },
      {
        "id": "C",
        "label": {
          "de": "Gebackenes Hähnchenbrustfilet",
          "en": "Breaded chicken breast fillet",
          "vi": "Ức gà tẩm bột chiên"
        },
        "priceCents": 1290,
        "allergens": []
      },
      {
        "id": "D",
        "label": {
          "de": "Gegrilltes Hähnchen-Brustfilet",
          "en": "Grilled chicken breast fillet",
          "vi": "Ức gà nướng"
        },
        "priceCents": 1290,
        "allergens": []
      },
      {
        "id": "E",
        "label": {
          "de": "Ente kross",
          "en": "Crispy duck",
          "vi": "Vịt quay giòn"
        },
        "priceCents": 1350,
        "allergens": []
      },
      {
        "id": "G",
        "label": {
          "de": "Garnelen",
          "en": "Prawns",
          "vi": "Tôm"
        },
        "priceCents": 1290,
        "allergens": []
      },
      {
        "id": "R",
        "label": {
          "de": "Marinierter Rindfleisch",
          "en": "Marinated beef",
          "vi": "Bò ướp"
        },
        "priceCents": 1350,
        "allergens": []
      },
      {
        "id": "H",
        "label": {
          "de": "Gegrillter Lachs",
          "en": "Grilled salmon",
          "vi": "Cá hồi nướng"
        },
        "priceCents": 1490,
        "allergens": []
      },
      {
        "id": "I",
        "label": {
          "de": "Gebackener Seitan mit Sesam",
          "en": "Breaded seitan with sesame",
          "vi": "Seitan chiên mè"
        },
        "priceCents": 1290,
        "allergens": []
      }
    ]
  },
  {
    "id": "81",
    "categoryId": "nudelsalate",
    "name": {
      "de": "Bún Bò Nam Bộ",
      "en": "Bun Bo Nam Bo",
      "vi": "Bún bò Nam Bộ"
    },
    "description": {
      "de": "Typisch süd-vietnamesische Esskultur mit dünnen Reisbandnudeln, frischem Salat, Röstzwiebeln, Kräutern und hausgemachtem Limetten-Dressing.",
      "en": "A southern Vietnamese classic with thin rice noodles, fresh salad, crispy fried onions, herbs and homemade lime dressing.",
      "vi": "Món đặc trưng miền Nam với bún sợi nhỏ, rau sống, hành phi, rau thơm và sốt chanh tự làm."
    },
    "allergens": [
      "E",
      "H",
      "N",
      "I"
    ],
    "variants": [
      {
        "id": "A",
        "label": {
          "de": "Gebackener Tofu",
          "en": "Fried tofu",
          "vi": "Đậu phụ chiên"
        },
        "priceCents": 1050,
        "allergens": []
      },
      {
        "id": "B",
        "label": {
          "de": "Hähnchenbrustfilet",
          "en": "Chicken breast fillet",
          "vi": "Ức gà"
        },
        "priceCents": 1190,
        "allergens": []
      },
      {
        "id": "C",
        "label": {
          "de": "Marinierter Rindfleisch",
          "en": "Marinated beef",
          "vi": "Bò ướp"
        },
        "priceCents": 1250,
        "allergens": []
      },
      {
        "id": "D",
        "label": {
          "de": "Nem Ha Noi (3 Stk.)",
          "en": "Nem Ha Noi (3 pcs)",
          "vi": "Nem Hà Nội (3 cuốn)"
        },
        "priceCents": 1090,
        "allergens": []
      }
    ]
  },
  {
    "id": "82",
    "categoryId": "gebratene-nudeln",
    "name": {
      "de": "Udon Yaki",
      "en": "Udon Yaki",
      "vi": "Udon xào"
    },
    "description": {
      "de": "Udon-Nudeln im heißen Wok mit Ei und frischem Gemüse gebraten, verfeinert mit vietnamesischen Kräutern, Erdnüssen und Röstzwiebeln.",
      "en": "Udon noodles stir-fried in a hot wok with egg and fresh vegetables, refined with Vietnamese herbs, peanuts and crispy fried onions.",
      "vi": "Mì udon xào trong chảo nóng với trứng và rau củ tươi, thêm rau thơm Việt, đậu phộng và hành phi."
    },
    "allergens": [
      "A",
      "F"
    ],
    "variants": [
      {
        "id": "A",
        "label": {
          "de": "Gebackener Tofu",
          "en": "Fried tofu",
          "vi": "Đậu phụ chiên"
        },
        "priceCents": 1190,
        "allergens": []
      },
      {
        "id": "B",
        "label": {
          "de": "Hähnchenbrustfilet",
          "en": "Chicken breast fillet",
          "vi": "Ức gà"
        },
        "priceCents": 1290,
        "allergens": []
      },
      {
        "id": "C",
        "label": {
          "de": "Gebackenes Hähnchenbrustfilet",
          "en": "Breaded chicken breast fillet",
          "vi": "Ức gà tẩm bột chiên"
        },
        "priceCents": 1290,
        "allergens": []
      },
      {
        "id": "D",
        "label": {
          "de": "Gegrilltes Hähnchen-Brustfilet",
          "en": "Grilled chicken breast fillet",
          "vi": "Ức gà nướng"
        },
        "priceCents": 1290,
        "allergens": []
      },
      {
        "id": "E",
        "label": {
          "de": "Ente kross",
          "en": "Crispy duck",
          "vi": "Vịt quay giòn"
        },
        "priceCents": 1350,
        "allergens": []
      },
      {
        "id": "G",
        "label": {
          "de": "Garnelen",
          "en": "Prawns",
          "vi": "Tôm"
        },
        "priceCents": 1290,
        "allergens": []
      },
      {
        "id": "R",
        "label": {
          "de": "Marinierter Rindfleisch",
          "en": "Marinated beef",
          "vi": "Bò ướp"
        },
        "priceCents": 1350,
        "allergens": []
      },
      {
        "id": "H",
        "label": {
          "de": "Gegrillter Lachs",
          "en": "Grilled salmon",
          "vi": "Cá hồi nướng"
        },
        "priceCents": 1490,
        "allergens": []
      },
      {
        "id": "I",
        "label": {
          "de": "Gebackener Seitan mit Sesam",
          "en": "Breaded seitan with sesame",
          "vi": "Seitan chiên mè"
        },
        "priceCents": 1290,
        "allergens": []
      }
    ]
  },
  {
    "id": "83",
    "categoryId": "gebratene-nudeln",
    "name": {
      "de": "Pho Xao",
      "en": "Pho Xao",
      "vi": "Phở xào"
    },
    "description": {
      "de": "Gebratene Reisbandnudeln mit Ei, Pak Choi, Porree, Möhren, Sojasprossen und Tamarindensoße, verfeinert mit Röstzwiebeln und Erdnüssen.",
      "en": "Stir-fried rice noodles with egg, pak choi, leek, carrots, bean sprouts and tamarind sauce, refined with crispy fried onions and peanuts.",
      "vi": "Bánh phở xào với trứng, cải thìa, tỏi tây, cà rốt, giá đỗ và sốt me, thêm hành phi và đậu phộng."
    },
    "allergens": [
      "C",
      "N"
    ],
    "variants": [
      {
        "id": "A",
        "label": {
          "de": "Gebackener Tofu",
          "en": "Fried tofu",
          "vi": "Đậu phụ chiên"
        },
        "priceCents": 1050,
        "allergens": []
      },
      {
        "id": "B",
        "label": {
          "de": "Hähnchenbrustfilet",
          "en": "Chicken breast fillet",
          "vi": "Ức gà"
        },
        "priceCents": 1190,
        "allergens": []
      },
      {
        "id": "C",
        "label": {
          "de": "Gebackenes Hähnchenbrustfilet",
          "en": "Breaded chicken breast fillet",
          "vi": "Ức gà tẩm bột chiên"
        },
        "priceCents": 1150,
        "allergens": []
      },
      {
        "id": "D",
        "label": {
          "de": "Gegrilltes Hähnchen-Brustfilet",
          "en": "Grilled chicken breast fillet",
          "vi": "Ức gà nướng"
        },
        "priceCents": 1190,
        "allergens": []
      },
      {
        "id": "E",
        "label": {
          "de": "Ente kross",
          "en": "Crispy duck",
          "vi": "Vịt quay giòn"
        },
        "priceCents": 1350,
        "allergens": []
      },
      {
        "id": "G",
        "label": {
          "de": "Garnelen",
          "en": "Prawns",
          "vi": "Tôm"
        },
        "priceCents": 1190,
        "allergens": []
      },
      {
        "id": "R",
        "label": {
          "de": "Marinierter Rindfleisch",
          "en": "Marinated beef",
          "vi": "Bò ướp"
        },
        "priceCents": 1290,
        "allergens": []
      },
      {
        "id": "H",
        "label": {
          "de": "Gegrillter Lachs",
          "en": "Grilled salmon",
          "vi": "Cá hồi nướng"
        },
        "priceCents": 1490,
        "allergens": []
      },
      {
        "id": "I",
        "label": {
          "de": "Gebackener Seitan mit Sesam",
          "en": "Breaded seitan with sesame",
          "vi": "Seitan chiên mè"
        },
        "priceCents": 1090,
        "allergens": []
      }
    ]
  },
  {
    "id": "84",
    "categoryId": "gebratene-nudeln",
    "name": {
      "de": "Gebratene Nudeln",
      "en": "Fried Noodles",
      "vi": "Mì xào"
    },
    "description": {
      "de": "Gebratene Eiernudeln (Weizen) mit Ei, Porree, Chinakohl, Möhren und Sojasprossen.",
      "en": "Stir-fried egg noodles (wheat) with egg, leek, Chinese cabbage, carrots and bean sprouts.",
      "vi": "Mì trứng xào (lúa mì) với trứng, tỏi tây, cải thảo, cà rốt và giá đỗ."
    },
    "allergens": [
      "C",
      "N"
    ],
    "variants": [
      {
        "id": "A",
        "label": {
          "de": "Gebackener Tofu",
          "en": "Fried tofu",
          "vi": "Đậu phụ chiên"
        },
        "priceCents": 1090,
        "allergens": []
      },
      {
        "id": "B",
        "label": {
          "de": "Hähnchenbrustfilet",
          "en": "Chicken breast fillet",
          "vi": "Ức gà"
        },
        "priceCents": 1150,
        "allergens": []
      },
      {
        "id": "C",
        "label": {
          "de": "Gebackenes Hähnchenbrustfilet",
          "en": "Breaded chicken breast fillet",
          "vi": "Ức gà tẩm bột chiên"
        },
        "priceCents": 1190,
        "allergens": []
      },
      {
        "id": "D",
        "label": {
          "de": "Gegrilltes Hähnchen-Brustfilet",
          "en": "Grilled chicken breast fillet",
          "vi": "Ức gà nướng"
        },
        "priceCents": 1190,
        "allergens": []
      },
      {
        "id": "E",
        "label": {
          "de": "Ente kross",
          "en": "Crispy duck",
          "vi": "Vịt quay giòn"
        },
        "priceCents": 1250,
        "allergens": []
      },
      {
        "id": "G",
        "label": {
          "de": "Garnelen",
          "en": "Prawns",
          "vi": "Tôm"
        },
        "priceCents": 1190,
        "allergens": []
      },
      {
        "id": "R",
        "label": {
          "de": "Marinierter Rindfleisch",
          "en": "Marinated beef",
          "vi": "Bò ướp"
        },
        "priceCents": 1290,
        "allergens": []
      },
      {
        "id": "H",
        "label": {
          "de": "Gegrillter Lachs",
          "en": "Grilled salmon",
          "vi": "Cá hồi nướng"
        },
        "priceCents": 1490,
        "allergens": []
      },
      {
        "id": "I",
        "label": {
          "de": "Gebackener Seitan mit Sesam",
          "en": "Breaded seitan with sesame",
          "vi": "Seitan chiên mè"
        },
        "priceCents": 1090,
        "allergens": []
      }
    ]
  },
  {
    "id": "86",
    "categoryId": "gebratener-reis",
    "name": {
      "de": "Com Rang",
      "en": "Com Rang",
      "vi": "Cơm rang"
    },
    "description": {
      "de": "Gebratener Reis mit Eier-Omelette, frischem Gemüse, Erbsen, Bohnen, Karotten, Mais und Zwiebeln.",
      "en": "Fried rice with egg omelette, fresh vegetables, peas, beans, carrots, corn and onions.",
      "vi": "Cơm chiên với trứng ốp la, rau củ tươi, đậu Hà Lan, đậu, cà rốt, bắp và hành."
    },
    "allergens": [],
    "variants": [
      {
        "id": "A",
        "label": {
          "de": "Gebackener Tofu",
          "en": "Fried tofu",
          "vi": "Đậu phụ chiên"
        },
        "priceCents": 1090,
        "allergens": []
      },
      {
        "id": "B",
        "label": {
          "de": "Hähnchenbrustfilet",
          "en": "Chicken breast fillet",
          "vi": "Ức gà"
        },
        "priceCents": 1150,
        "allergens": []
      },
      {
        "id": "C",
        "label": {
          "de": "Gebackenes Hähnchenbrustfilet",
          "en": "Breaded chicken breast fillet",
          "vi": "Ức gà tẩm bột chiên"
        },
        "priceCents": 1190,
        "allergens": []
      },
      {
        "id": "D",
        "label": {
          "de": "Gegrilltes Hähnchen-Brustfilet",
          "en": "Grilled chicken breast fillet",
          "vi": "Ức gà nướng"
        },
        "priceCents": 1290,
        "allergens": []
      },
      {
        "id": "E",
        "label": {
          "de": "Ente kross",
          "en": "Crispy duck",
          "vi": "Vịt quay giòn"
        },
        "priceCents": 1250,
        "allergens": []
      },
      {
        "id": "G",
        "label": {
          "de": "Garnelen",
          "en": "Prawns",
          "vi": "Tôm"
        },
        "priceCents": 1190,
        "allergens": []
      },
      {
        "id": "R",
        "label": {
          "de": "Marinierter Rindfleisch",
          "en": "Marinated beef",
          "vi": "Bò ướp"
        },
        "priceCents": 1290,
        "allergens": []
      },
      {
        "id": "H",
        "label": {
          "de": "Gegrillter Lachs",
          "en": "Grilled salmon",
          "vi": "Cá hồi nướng"
        },
        "priceCents": 1490,
        "allergens": []
      },
      {
        "id": "I",
        "label": {
          "de": "Gebackener Seitan mit Sesam",
          "en": "Breaded seitan with sesame",
          "vi": "Seitan chiên mè"
        },
        "priceCents": 1090,
        "allergens": []
      }
    ]
  }
];
