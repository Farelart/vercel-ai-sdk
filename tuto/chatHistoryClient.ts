import { type ModelMessage } from "ai";
import { startServer } from "./chatHistory.js";

async function main() {
    const server = await startServer();

    const messages: ModelMessage[] = [
        {
            role: "system",
            content: "You are a helpful assistant."
        },
        {
            role: "user",
            content: "What's the capital of Wales?"
        }
    ];

    try {
        const response = await fetch('http://localhost:4317/api/get-completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ messages }),
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        const newMessages = data.messages as ModelMessage[];
        const allMessages = [...messages, ...newMessages];
        console.log('Response:', allMessages);
    } catch (error) {
        console.error('Error:', error);
    } finally {
        server.close();
    }
}

main().catch(console.error);