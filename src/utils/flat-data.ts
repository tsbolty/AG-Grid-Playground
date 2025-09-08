import { v4 as uuidv4 } from "uuid";
import successImage from "../assets/success.jpeg";

export const colorOptions = [
  {
    id: 101,
    hexCode: "#d4af37",
    imageUrl: "https://example.com/images/gold-swatch.png",
    colorName: "Metallic Gold",
    assocId: 582,
    colorNo: 101,
    status: "Active",
    isArtwork: false,
    attributeList: [
      {
        value:
          "test value with a really long name to see how it handles it with a really long name to see how it handles it",
        label: "Test Label",
        key: `test-key-1`,
      },
      {
        value: "Another Value",
        label: "Another Label with a really long name to see how it handles it",
        key: `another-test-key-1`,
      },
    ],
  },
  {
    id: 102,
    hexCode: "#36454f",
    imageUrl: null,
    colorName: "Charcoal Grey",
    assocId: 582,
    colorNo: 102,
    status: "Active",
    isArtwork: false,
    attributeList: [
      {
        value: "test value with a really long name to see how it handles it",
        label: "Test Label",
        key: `test-key-2`,
      },
      {
        value: "Another Value",
        label: "Another Label with a really long name to see how it handles it",
        key: `another-test-key-2`,
      },
    ],
    rightSection: null,
  },
  {
    id: 103,
    hexCode: "#e6e6fa",
    imageUrl: "https://example.com/images/lavender.png",
    colorName: "Lavender",
    assocId: 583,
    colorNo: 103,
    status: "Inactive",
    isArtwork: false,
    attributeList: [
      {
        value: "test value with a really long name to see how it handles it",
        label: "Test Label",
        key: `test-key-3`,
      },
      {
        value: "Another Value",
        label: "Another Label with a really long name to see how it handles it",
        key: `another-test-key-3`,
      },
    ],
    rightSection: null,
  },
  {
    id: 104,
    hexCode: "#f0f8ff",
    imageUrl: null,
    colorName: "Alice Blue",
    assocId: 583,
    colorNo: 104,
    status: "Active",
    isArtwork: false,
    attributeList: [
      {
        value: "test value with a really long name to see how it handles it",
        label: "Test Label",
        key: `test-key-4`,
      },
      {
        value: "Another Value",
        label: "Another Label with a really long name to see how it handles it",
        key: `another-test-key-4`,
      },
    ],
    rightSection: null,
  },
  {
    id: 105,
    hexCode: null,
    imageUrl: "https://example.com/art/paisley-pattern.jpg",
    colorName: "Paisley Print",
    assocId: 584,
    colorNo: 105,
    status: "Active",
    isArtwork: true,
    attributeList: [
      {
        value: "test value with a really long name to see how it handles it",
        label: "Test Label",
        key: `test-key-5`,
      },
      {
        value: "Another Value",
        label: "Another Label with a really long name to see how it handles it",
        key: `another-test-key-5`,
      },
    ],
    rightSection: null,
  },
  {
    id: 106,
    hexCode: "#008080",
    imageUrl: "https://example.com/images/teal-swatch.png",
    colorName: "Teal",
    assocId: 584,
    colorNo: 106,
    status: "Active",
    isArtwork: false,
    attributeList: [
      {
        value: "test value with a really long name to see how it handles it",
        label: "Test Label",
        key: `test-key-6`,
      },
      {
        value: "Another Value",
        label: "Another Label with a really long name to see how it handles it",
        key: `another-test-key-6`,
      },
    ],
    rightSection: null,
  },
  {
    id: 107,
    hexCode: "#fa8072",
    imageUrl: null,
    colorName: "Salmon",
    assocId: 585,
    colorNo: 107,
    status: "Pending",
    isArtwork: false,
    attributeList: [
      {
        value: "test value with a really long name to see how it handles it",
        label: "Test Label",
        key: `test-key-7`,
      },
      {
        value: "Another Value",
        label: "Another Label with a really long name to see how it handles it",
        key: `another-test-key-7`,
      },
    ],
    rightSection: null,
  },
  {
    id: 108,
    hexCode: null,
    imageUrl: "https://example.com/art/floral-burst.jpg",
    colorName: "Floral Burst",
    assocId: 585,
    colorNo: 108,
    status: "Active",
    isArtwork: true,
    attributeList: [
      {
        value: "test value with a really long name to see how it handles it",
        label: "Test Label",
        key: `test-key-8`,
      },
      {
        value: "Another Value",
        label: "Another Label with a really long name to see how it handles it",
        key: `another-test-key-8`,
      },
    ],
    rightSection: null,
  },
  {
    id: 109,
    hexCode: "#ffdab9",
    imageUrl: "https://example.com/images/peach-puff.png",
    colorName: "Peach Puff",
    assocId: 586,
    colorNo: 109,
    status: "Active",
    isArtwork: false,
    attributeList: [
      {
        value: "test value with a really long name to see how it handles it",
        label: "Test Label",
        key: `test-key-9`,
      },
      {
        value: "Another Value",
        label: "Another Label with a really long name to see how it handles it",
        key: `another-test-key-9`,
      },
    ],
    rightSection: null,
  },
  {
    id: 110,
    hexCode: "#4682b4",
    imageUrl: null,
    colorName: "Steel Blue",
    assocId: 586,
    colorNo: 110,
    status: "Inactive",
    isArtwork: false,
    attributeList: [
      {
        value: "test value with a really long name to see how it handles it",
        label: "Test Label",
        key: `test-key-10`,
      },
      {
        value: "Another Value",
        label: "Another Label with a really long name to see how it handles it",
        key: `another-test-key-10`,
      },
    ],
    rightSection: null,
  },
];

export const generateFlatData = (rowCount: number): any[] => {
  const data: any[] = [];
  const dropdownOptions = ["option1", "option2", "option3"];

  for (let i = 0; i < rowCount; i++) {
    const row: any = {
      id: uuidv4(),
      image: successImage,
      color_variant_count: String(Math.floor(Math.random() * 10)),
      name: `Name ${i}`,
      style_no: `Style ${i}`,
      description: `Description ${i} with a super long name to see how truncation will work and how it will respond to changes in row height when we change a color selection. I'm hoping that this thing just truncates correctly with the max character count`,
      category: `Category ${i}`,
      year: 2020 + (i % 5),
      season: ["Spring", "Summer", "Fall", "Winter"][i % 4],
      division: `Division ${i % 3}`,
      collections: `Collection ${i % 2}`,
      color: `Color ${i % 5}`,
      dropdown:
        dropdownOptions[Math.floor(Math.random() * dropdownOptions.length)],
    };
    // Assign a random color to every color cell in this row
    for (let j = 0; j < 100; j++) {
      row[`colorData_${j + 1}`] =
        colorOptions[Math.floor(Math.random() * colorOptions.length)];
    }
    data.push(row);
  }
  return data;
};
