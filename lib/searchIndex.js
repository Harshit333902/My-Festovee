import Fuse from "fuse.js";

export function createSearchIndex(products) {
  return new Fuse(products, {
    keys: [
      { name: "name", weight: 0.6 },
      { name: "category", weight: 0.3 },
      { name: "description", weight: 0.1 },
    ],
    threshold: 0.35, // typo tolerance
    ignoreLocation: true,
    minMatchCharLength: 2,
  });
}
