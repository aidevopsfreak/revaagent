import express from 'express';
import cors from 'cors';
import { AzureOpenAI } from "openai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Azure OpenAI configuration
const endpoint = process.env["AZURE_OPENAI_ENDPOINT"] || "https://siaiva.openai.azure.com/";
const apiKey = process.env["AZURE_OPENAI_API_KEY"] || "<REPLACE_WITH_YOUR_KEY_VALUE_HERE>";
const apiVersion = "2025-01-01-preview";
const deployment = "o4-mini";

const client = new AzureOpenAI({ endpoint, apiKey, apiVersion, deployment });

// Chat API endpoint
app.post('/api/chat', async (req, res) => {
  try {
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    const result = await client.chat.completions.create({
      model: deployment,
      messages: [
        { role: "system", content: "You are DeloAI, an AI assistant for company resources, IT support, and productivity tools. Be helpful, professional, and concise in your responses." },
        { role: "user", content: message }
      ],
      max_completion_tokens: 1000
    });

    const response = result.choices[0]?.message?.content || 'I apologize, but I couldn\'t process your request. Please try again.';
    
    res.json({ response });
  } catch (error) {
    console.error('Error calling Azure OpenAI:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Start server
app.listen(PORT, () => {
  console.log(`DeloAI backend server running on http://localhost:${PORT}`);
});

// Export the original main function for standalone usage
export async function main() {
  const result = await client.chat.completions.create({
    model: deployment,
    messages: [
      { role: "developer", content: "You are an AI assistant that helps people find information." }
    ],
    max_completion_tokens: 40000
  });

  console.log(JSON.stringify(result, null, 2));
}

// If this file is run directly, call the main function
if (require.main === module) {
  main().catch((err) => {
    console.error("The sample encountered an error:", err);
  });
}