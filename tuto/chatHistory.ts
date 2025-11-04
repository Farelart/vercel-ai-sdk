import { generateText, type ModelMessage } from "ai";
import {Hono} from "hono";
import {serve} from "@hono/node-server";
import { once } from "node:events";
import { createOpenAI } from "@ai-sdk/openai";


import dotenv from "dotenv";

dotenv.config();

const openai = createOpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
});

/* const messages: ModelMessage[] = [
    {
        role: "system",
        content: "You are a friendly greeter."
    },
    {
        role: "user",
        content: "Hello, how are you?"
    },
    {
        role: "assistant",
        content: "I'm doing well, thanks for asking!"
    }
] */

export const startServer = async () => {
    const app = new Hono();

    app.post("/api/get-completions", async(ctx) => {
        try {
            const body = await ctx.req.json();
            const messages = body.messages as ModelMessage[];

            const result = await generateText({
                model: openai("gpt-4o-mini"), // Fixed model name
                messages
            });

            const newMessage: ModelMessage = {
                role: "assistant",
                content: result.text
            };

            return ctx.json({ messages: [newMessage] });
        } catch (error) {
            console.error('Error:', error);
            return ctx.json({ error: 'Failed to process request' }, 500);
        }
    });

    const server = serve({
        fetch: app.fetch,
        port: 4317,
        hostname: "0.0.0.0"
    });

    await once(server, "listening");
    console.log("Server started at http://localhost:4317");
    return server;
}