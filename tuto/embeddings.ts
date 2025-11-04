import { createOpenAI } from "@ai-sdk/openai";
import { embedMany, embed, cosineSimilarity } from "ai";
import dotenv from "dotenv";

dotenv.config();

const openai = createOpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
});

const model = openai.embedding("text-embedding-3-small");

const values = ['Dog', 'Cat', 'Car', 'Bike'];

const { embeddings } = await embedMany({
  model,
  values,
});

console.log(embeddings);

const vectorDatabase = embeddings.map((embedding, index) => ({
    value: values[index],
    embedding,
}));

const searchTerm = await embed({
  model,
  value: 'Canine',
});

const entries = vectorDatabase.map((entry) => {
    return {
        value: entry.value,
        similarity: cosineSimilarity(
            entry.embedding,
            searchTerm.embedding,
        )
    }
})

const sortedEntries = entries.sort((a, b) => b.similarity - a.similarity);

console.log(sortedEntries);