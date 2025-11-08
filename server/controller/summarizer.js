import { InferenceClient } from "@huggingface/inference";
import dotenv from "dotenv";
dotenv.config();

const client = new InferenceClient(process.env.HF_API_KEY);


export async function summarizeText(text) {
    const response = await client.summarization({
        model:"facebook/bart-large-cnn",
        inputs:text
    });

    return response.summary_text;
}