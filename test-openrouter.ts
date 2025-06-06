const OpenAI = require('openai');

const openai = new OpenAI({
  baseURL: "https://openrouter.ai/api/v1",
  apiKey: "sk-your-real-api-key-here", // Replace this with your actual OpenRouter key
  defaultHeaders: {
    "HTTP-Referer": "https://your-site.com",
    "X-Title": "DeepSeek Clone Project",
  },
});

async function main() {
  const completion = await openai.chat.completions.create({
    model: "deepseek/deepseek-r1:free",
    messages: [
      {
        role: "user",
        content: "What is the meaning of life?",
      },
    ],
  });

  console.log("✅ Response:", completion.choices[0].message);
}

main().catch(console.error);
