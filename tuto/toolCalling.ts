import { tool, generateText } from "ai";
import { z } from "zod";
import { createOpenAI } from "@ai-sdk/openai";
import dotenv from "dotenv";

dotenv.config();

const openai = createOpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
});

const model = openai("gpt-4o-mini")

const logToConsoleTool = tool({
    description: "Logs a message to the console",
    inputSchema: z.object({
      message: z.string().describe("The message to log to the console"),
    }),
    execute: async ({ message }) => {
      console.log(message);
    },
});

const logToConsole = async (prompt: string) => {
    const { steps } = await generateText({
        model,
        prompt,
        system: 
        `
            Your only role in life is to log messages to the console.
            Use the tool provided to log the prompt to the console.
        `,
        tools: {
            logToConsole: logToConsoleTool,
        },
    })

    console.dir(steps[0]?.toolCalls, { depth: null })
}

await logToConsole("Hello World!");