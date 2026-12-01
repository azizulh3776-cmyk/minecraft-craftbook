export const recipes = [
  {
    id: "crafting_table",
    name: "Crafting Table",
    category: "Blocks",
    type: "shaped",
    output: {
      name: "Crafting Table",
      count: 1,
      image:
        "https://minecraft.wiki/images/Crafting_Table_JE7_BE4.png",
    },
    pattern: [
      ["oak_planks", "oak_planks", ""],
      ["oak_planks", "oak_planks", ""],
      ["", "", ""],
    ],
    ingredients: [
      {
        id: "oak_planks",
        name: "Oak Planks",
        count: 4,
        image:
          "https://minecraft.wiki/images/Oak_Planks_JE5_BE3.png",
      },
    ],
  },

  {
    id: "diamond_sword",
    name: "Diamond Sword",
    category: "Combat",
    type: "shaped",
    output: {
      name: "Diamond Sword",
      count: 1,
      image:
        "https://minecraft.wiki/images/Diamond_Sword_JE3_BE3.png",
    },
    pattern: [
      ["", "diamond", ""],
      ["", "diamond", ""],
      ["", "stick", ""],
    ],
    ingredients: [
      {
        id: "diamond",
        name: "Diamond",
        count: 2,
        image:
          "https://minecraft.wiki/images/Diamond_JE3_BE3.png",
      },
      {
        id: "stick",
        name: "Stick",
        count: 1,
        image:
          "https://minecraft.wiki/images/Stick_JE2_BE2.png",
      },
    ],
  },

  {
    id: "furnace",
    name: "Furnace",
    category: "Blocks",
    type: "shaped",
    output: {
      name: "Furnace",
      count: 1,
      image:
        "https://minecraft.wiki/images/Furnace_JE5_BE2.png",
    },
    pattern: [
      ["cobblestone", "cobblestone", "cobblestone"],
      ["cobblestone", "", "cobblestone"],
      ["cobblestone", "cobblestone", "cobblestone"],
    ],
    ingredients: [
      {
        id: "cobblestone",
        name: "Cobblestone",
        count: 8,
        image:
          "https://minecraft.wiki/images/Cobblestone_JE4_BE3.png",
      },
    ],
  },
];