import express from "express";
import multer from "multer";
import cors from "cors";
import { summarizeText } from "./controller/summarizer.js";
import { extractText } from "./controller/extractFile.js";

const app = express();
app.use(cors());
app.use(express.json());

const upload = multer({ dest: "uploads/" });

app.post("/text", async (req, res) => {
  try {
    const { text } = req.body;

    if (!text || text.trim() === "") {
      return res.status(400).json({ error: "Text is required" });
    }

    const summary = await summarizeText(text);
    res.json({ summary });
  } catch (err) {
    res.status(500).json({ error: "Summarization failed" });
  }
});


app.post("/fileText", upload.single("doc"), async (req, res) => {
  console.log("route run");
  try {
    if (!req.file)
      return res.status(400).json({ error: "File is required" });

    const extractedText = await extractText(req.file);

    if (!extractedText || extractedText.trim() === "") {
      return res.status(400).json({ error: "No text extracted" });
    }

    const summary = await summarizeText(extractedText);

    res.json({ summary });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "File processing failed" });
  }
});

app.listen(5000, () => console.log("Backend running on 5000"));
