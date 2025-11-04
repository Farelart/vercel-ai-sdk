import { createOpenAI } from "@ai-sdk/openai";
import { generateObject } from "ai";
import {z} from "zod";
import path from "path";
import dotenv from "dotenv";
import { readFileSync } from "fs";
dotenv.config();

const openai = createOpenAI({
    apiKey: process.env.OPENAI_API_KEY!,
})

const schema = z.object({
    total: z.number(),
    currency: z.string(),
    invoiceNumber: z.string(),
    companyAddress: z.string(),
    companyName: z.string(),
    invoiceAddress: z.string()
});

export const extractDataFromInvoice = async (invoicePath: string) => {
    const {object} = await generateObject({
        model: openai('gpt-4o'),
        schema,
        system: "You will receive an invoice.Extract the total, currency, invoice number, company address, company name, and invoice address from this invoice PDF.",
        messages: [
            {
                role: "user",
                content: [
                   {
                    type: "file" as const,
                    data: readFileSync(invoicePath),
                    mediaType: "application/pdf",
                   }
                ]
            }
        ]
    })

    return object;
}

const result = await extractDataFromInvoice(
    path.join(import.meta.dirname, "./invoice-1.pdf")
)

console.log(result);