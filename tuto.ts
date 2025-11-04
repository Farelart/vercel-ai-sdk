import { createOpenAI } from "@ai-sdk/openai";
import { generateText, streamText } from "ai";

import dotenv from "dotenv";

dotenv.config();

const openai = createOpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
});

export const anwerMyQuestion = async (prompt: string) => {
    /* const {text} = await generateText({
        model : openai('gpt-4o-mini')
        , prompt}) */
    const {textStream, text} = await streamText({
        model : openai('gpt-4o-mini')
        , prompt
    })

    for await (const text of textStream) {
        process.stdout.write(text);
    }

    console.log(text);
    
    return textStream;
}

const answer = await anwerMyQuestion("What is the meaning of life?");
/* console.log(answer); */