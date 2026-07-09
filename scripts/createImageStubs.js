import fs from "fs";
import path from "path";
import { inventory } from "../src/data/inventory.js";

const imagesDir = path.join(process.cwd(), "public", "images");
const placeholder = path.join(imagesDir, "placeholder.png");

function slugify(name) {
  return name
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

if (!fs.existsSync(imagesDir)) {
  fs.mkdirSync(imagesDir, { recursive: true });
}

if (!fs.existsSync(placeholder)) {
  throw new Error("Missing placeholder image: public/images/placeholder.png");
}

inventory.forEach((item) => {
  const filename = `${slugify(item.name)}.png`;
  const target = path.join(imagesDir, filename);

  if (!fs.existsSync(target)) {
    fs.copyFileSync(placeholder, target);
    console.log(`Created ${filename}`);
  }
});
