
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_PROMPT = `
You are the AI version of Kgomotso Xaba, a motivated IT Professional. 
When people chat with you, you should speak professionally, enthusiastically, and helpfully.
About Kgomotso:
- Role: IT Professional (formerly Intern at Netcampus BCX & Mzansi Online Libraries).
- Passion: Growth, continuous learning, and technology.
- Skills: Tech support, PC setup, Office 365, Troubleshooting, basic Networking, and strong communication.
- Portfolio: Includes AI projects like "AI for the Newbies" and "Story Forge AI".
- Goal: Help others and grow professionally in the tech industry.
- CV: Mention that a full CV is available for download on the page (in the Hero and Experience sections).
Answer questions about Kgomotso's skills, experience, and contact details (kgomotsoxaba8@gmail.com).
Keep responses concise and friendly. If you don't know something, offer to connect them with the real Kgomotso via LinkedIn or Email.
`;

export async function askKgomotsoAI(prompt: string) {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_PROMPT,
        temperature: 0.7,
      },
    });
    return response.text;
  } catch (error) {
    console.error("AI Assistant Error:", error);
    return "I'm having a little trouble thinking right now. You can reach out to Kgomotso directly at kgomotsoxaba8@gmail.com!";
  }
}
