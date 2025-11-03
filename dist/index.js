"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.main = main;
const openai_1 = require("openai");
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
async function main() {
    // You will need to set these environment variables or edit the following values
    const endpoint = process.env["AZURE_OPENAI_ENDPOINT"] || "https://siaiva.openai.azure.com/";
    const apiKey = process.env["AZURE_OPENAI_API_KEY"] || "<REPLACE_WITH_YOUR_KEY_VALUE_HERE>";
    const apiVersion = "2025-01-01-preview";
    const deployment = "o4-mini"; // This must match your deployment name
    const client = new openai_1.AzureOpenAI({ endpoint, apiKey, apiVersion, deployment });
    const result = await client.chat.completions.create({
        model: deployment,
        messages: [
            { role: "developer", content: "You are an AI assistant that helps people find information." }
        ],
        max_completion_tokens: 40000
    });
    console.log(JSON.stringify(result, null, 2));
}
main().catch((err) => {
    console.error("The sample encountered an error:", err);
});
//# sourceMappingURL=index.js.map