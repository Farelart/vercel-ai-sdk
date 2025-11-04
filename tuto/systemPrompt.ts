import { generateText } from "ai";
import { createOpenAI } from "@ai-sdk/openai";


import dotenv from "dotenv";

dotenv.config();

const openai = createOpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
});

export const summarizeText = async (input: string) => {
    const {text} = await generateText({
        model: openai("gpt-4o-mini"),
        messages: [
            {
                role: "system",
                content: `
                    You are a text summarizer.
                    Summarize the text you receive.
                    Be concise.
                    Return only the summary.
                    Do not use the phrase "here is a summary"
                    Highlight relevant phrases in bold.
                    The summary should be two sentences long.
                `,
            },
            {
                role: "user",
                content: input,
            }
        ]
    })

    return text;
};