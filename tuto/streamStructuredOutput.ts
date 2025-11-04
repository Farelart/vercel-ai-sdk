import { streamObject } from "ai";
import {z} from "zod";
import { createOpenAI } from "@ai-sdk/openai";
import dotenv from "dotenv";

dotenv.config();

const openai = createOpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
});

const schema = z.object({
    recipe: z.object({
        name: z.string().describe("The title of the recipe"),
        ingredients: z.array(
            z.object({
                name: z.string(),
                amount: z.string()
            })
        ).describe("The ingredients needed for the recipe"),
        steps: z.array(z.string()).describe("The steps to make the recipe")
    })
})

export const createRecipe = async (prompt: string) => {
    const result = await streamObject({
        model : openai("gpt-4o-mini"),
        schema,
        prompt,
        schemaName: "Recipe",
        system:
         `
            You are helping a user create a recipe.
            Use British English variants of ingredients names.
            like Coriander over Cilantro
         `
    })

    for await (const obj of result.partialObjectStream) {
        console.clear();
        console.dir(obj, {depth: null})
    }

    const finalObject = await result.object;

    return finalObject.recipe;
}

const result = await createRecipe("how to make baba ganoush?")
