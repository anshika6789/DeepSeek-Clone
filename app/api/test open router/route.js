import { NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({
  baseURL: 'https://openrouter.ai/api/v1',
  apiKey: process.env.OPENROUTER_API_KEY,
  defaultHeaders: {
    "HTTP-Referer": "https://your-site.com",
    "X-Title": "DeepSeek Clone",
  },
});

export async function GET() {
  try {
    const completion = await openai.chat.completions.create({
      model: 'deepseek/deepseek-r1:free',
      messages: [
        {
          role: 'user',
          content: 'Hello from OpenRouter test!',
        },
      ],
    });

    return NextResponse.json({ success: true, message: completion.choices[0].message });
  } catch (error) {
    console.error("🔥 OpenRouter test failed:", error);
    return NextResponse.json({ success: false, error: error.message });
  }
}

