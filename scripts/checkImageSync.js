import fs from "fs";
import path from "path";
import { inventory } from "../src/data/inventory.js";

const publicImagesDir = path.join(process.cwd(), "public", "images");

let missing = [];

for (const item of inventory) {
  const imagePath = item.image.replace("/images/", "");
  const fullPath = path.join(publicImagesDir, imagePath);

  if (!fs.existsSync(fullPath)) {
    missing.push({
      item: item.name,
      expected: item.image,
    });
  }
}

if (missing.length > 0) {
  console.log("Missing image files:");
  console.table(missing);
  process.exit(1);
}

console.log("All inventory images have matching files.");
