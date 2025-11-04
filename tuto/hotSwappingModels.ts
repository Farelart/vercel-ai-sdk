import { generateText, type LanguageModel } from "ai";
import { createOpenAI } from "@ai-sdk/openai";
import dotenv from "dotenv";

dotenv.config();

const openai = createOpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
});

export const ask = async (
    prompt: string,
    model: LanguageModel
) => {
    const {text} = await generateText({
        model,
        prompt,
    });
    return text;
};

const prompt = `Tell me a story about your grandmother.`;

const gpt4oMini = openai("gpt-4o-mini");
const gpt4o = openai("gpt-4o");

const gpt4oMiniResponse = await ask(prompt, gpt4oMini);


console.log(gpt4oMiniResponse);