import z from "zod";
import { tool, streamText, generateText, stepCountIs } from "ai";
import { createOpenAI } from "@ai-sdk/openai";
import dotenv from "dotenv";

dotenv.config();

const openai = createOpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
});

const model = openai('gpt-4o-mini');

const getWeatherTool = tool({
    description: "Get the current weather in a given location",
    inputSchema: z.object({
        city: z.string().describe("The city to get the weather for")
    }),
    execute: async({ city }) => {
        return `The weather in ${city} is 25 degrees Celsius and warm.`;
    }
})

const askQuestion = async (prompt: string) => {
    const {textStream, steps} = await streamText({
        model,
        prompt,
        tools: {
            getWeather: getWeatherTool,
        },
        stopWhen: stepCountIs(3)
    })

    for await (const text of textStream) {
        process.stdout.write(text);
    } 

    console.log("\n\n");

/*     console.dir(await steps, {depth: null});
 */}

await askQuestion(`What's the weather in London ?`);
