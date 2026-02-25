import { GoogleGenAI } from "@google/genai";
import fs from "fs";

async function generateImage() {
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            text: 'A beautiful, modern, welcoming church building with people gathering outside, warm sunlight, cinematic lighting, photorealistic, high quality, wide angle shot',
          },
        ],
      },
      config: {
        imageConfig: {
          aspectRatio: "16:9",
        },
      },
    });

    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        const base64EncodeString = part.inlineData.data;
        fs.writeFileSync('public/hero-bg.png', Buffer.from(base64EncodeString, 'base64'));
        console.log('Image saved to public/hero-bg.png');
      }
    }
  } catch (error) {
    console.error('Error generating image:', error);
  }
}

generateImage();
