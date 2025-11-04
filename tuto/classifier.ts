import { generateObject } from "ai";
import { createOpenAI } from "@ai-sdk/openai";
import dotenv from "dotenv";

dotenv.config();

const openai = createOpenAI({
    apiKey: process.env.OPENAI_API_KEY!,
})

export const classifySentiment = async (text: string) => {
    const {object} = await generateObject({
        model: openai("gpt-4o-mini"),
        output: "enum",
        enum: ["positive", "negative", "neutral"],
        prompt: text,
        system: `
            Classify the sentiment of the text as either 
            positive, negative, or neutral.
        `
    })

    return object;
}

const result = await classifySentiment(`I'm not sure how i feel`);
console.log(result);
