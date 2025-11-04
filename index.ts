import { streamText } from "ai";
import { createOpenAI } from "@ai-sdk/openai";
// @ts-ignore
import screenshot from "screenshot-desktop";
import dotenv from "dotenv";

dotenv.config();

const openai = createOpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
});

async function main() {
  const imgBuffer = await screenshot({ format: "png" });
  console.log("Screenshot taken, size:", imgBuffer.length);

  const imgBase64 = imgBuffer.toString("base64");
  console.log("Image converted to base64, length:", imgBase64.length);

  const { textStream } = await streamText({
    model: openai("gpt-4o"),
    messages: [
      {
        role: "user",
        content: [
          { type: "text", text: "Describe the content of this image:" },
          { type: "image", 
            image: imgBase64,
            
          }
        ]
      }
    ]
  });

  for await (const chunk of textStream) {
    process.stdout.write(chunk);
  }
}

main();


