import { generateText } from "ai";
import { createOpenAI } from "@ai-sdk/openai";
import { readFileSync } from "fs";
import path from "path";
import dotenv from "dotenv";
dotenv.config();

const openai = createOpenAI({
    apiKey: process.env.OPENAI_API_KEY!,
})

const systemPrompt = `
    You will receive an image
    Please create an alt text for the imge
    Be concise
    Use adjectives only when necessary
    Do not pass 160 characters
    Use simple language
`

// ========================================
// IF THE IMAGE IS IN MEMORY
// ========================================

export const describeImageInMemory = async (
    imagePath: string
) => {
    const imageAsUint8Array = readFileSync(imagePath)

    const { text } = await generateText({
        model: openai('gpt-4o-mini'),
        system: systemPrompt,
        messages: [
            {
                role: "user",
                content: [
                    {
                        type: "image",
                        image: imageAsUint8Array
                    }
                ]
            }
        ]
    })

    return text;
}

// ========================================
// IF THE IMAGE IS IN AN URL
// ========================================

export const describeImageURL = async (
    imageURL: string
) => {
    const { text } = await generateText({
        model: openai('gpt-4o-mini'),
        system: systemPrompt,
        messages: [
            {
                role: "user",
                content: [
                    {
                        type: "image",
                        image: new URL(imageURL)
                    }
                ]
            }
        ]
    })

    return text;
}

const descriptionImagePath = await describeImageInMemory(
    path.join(import.meta.dirname, "../paper.png")
)

const descriptionImageURL = await describeImageURL(
    "https://ng.jumia.is/unsafe/fit-in/300x300/filters:fill(white)/product/65/7705814/1.jpg?4693"
)

console.log(descriptionImagePath);
console.log(descriptionImageURL);