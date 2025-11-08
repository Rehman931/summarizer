import multer from "multer";
import { PDFParse } from "pdf-parse";
import mammoth from "mammoth";
import fs from "fs";
import { error } from "console";

export async function extractText(file) {
  const { mimetype, path } = file;

  // for text file
  if (mimetype === "text/plain") {
    return fs.readFileSync(path, "utf8");
  }

  if (mimetype === "application/pdf") {
    const pdf = fs.readFileSync(path);
    const data = await PDFParse(pdf);
    return data.text;
  }

  if (
    mimetype ===
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
  ) {
    const buffer = fs.readFileSync(path);
    const result = await mammoth.extractRawText({ buffer });
    return result.value;
  }

  throw new Error("Unsupported file format");
}
