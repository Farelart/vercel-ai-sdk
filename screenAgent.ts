import { streamText, tool } from "ai";
import { createOpenAI } from "@ai-sdk/openai";
// @ts-ignore
import screenshot from "screenshot-desktop";
import dotenv from "dotenv";
import z from "zod";
import promptSync from "prompt-sync";

dotenv.config();

const openai = createOpenAI({ apiKey: process.env.OPENAI_API_KEY! });
const prompt = promptSync({ sigint: true });

async function main() {
  const userInput = prompt("You: ");

  const { textStream } = await streamText({
    model: openai("gpt-4o"),
    tools: {
      TakeScreenshot: tool({
        description: "Take a screenshot and return it as base64",
        inputSchema: z.object({ format: z.enum(["png", "jpg"]).default("png") }),
        execute: async ({ format }: { format: "png" | "jpg" }) => {
          const imgBuffer = await screenshot({ format });
          console.log("Screenshot taken, size:", imgBuffer.length);
          return imgBuffer.toString("base64");
        },
      }),
    },
    messages: [
      { role: "system", content: `
You are an AI assistant. 
Whenever the user asks about their screen, always use the TakeScreenshot tool first, then describe the screenshot in detail.
Think step by step.` },
      { role: "user", content: userInput }
    ],
  });

  process.stdout.write("AI: ");
  let printed = false;
  for await (const chunk of textStream) {
    printed = true;
    process.stdout.write(chunk);
  }
  if (!printed) console.log("[No output from AI]");
}

main();
