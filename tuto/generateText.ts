import { createOpenAI } from "@ai-sdk/openai";
import { generateText } from "ai";

import dotenv from "dotenv";

dotenv.config();

const openai = createOpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
});

export const anwerMyQuestion = async (prompt: string) => {
    const {text} = await generateText({
        model : openai('gpt-4o-mini')
        , prompt}) 
    
    return text;
}

const answer = await anwerMyQuestion("What is the meaning of life?");
console.log(answer); 