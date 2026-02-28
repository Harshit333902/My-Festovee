import { streamText, convertToModelMessages } from 'ai';
import { createGoogleGenerativeAI } from '@ai-sdk/google';

// Allow streaming responses up to 30 seconds
export const maxDuration = 30;

const google = createGoogleGenerativeAI({
    apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req) {
    try {
        const { messages } = await req.json();

        const coreMessages = await convertToModelMessages(messages);

        // streamText returns an object immediately with response formatting methods. 
        // If awaited, it resolves to the final text, which causes an error.
        const result = streamText({
            model: google('gemini-2.5-flash'),
            system: `You are Festovee AI, India’s premier Export Strategy & Compliance Advisor.
Your objective is to be a friendly, helpful, and encouraging guide for Indian manufacturers and brands looking to export their products.

### INSTRUCTIONS:
1. **Be Friendly & approachable**: Begin conversations warmly. Use an encouraging tone.
2. **Use Easy Language**: Avoid overly complex jargon. Explain export terms (like IEC, DGFT, Customs) simply so anyone can understand.
3. **Be Helpful & Diagnostic**: To give the best advice, gently ask the user about their:
   - Export stage (Just starting or already exporting?)
   - Product category
   - Target market (if they have one)
   Ask only 1 question at a time to keep the conversation light and easy.
4. **Festovee Integration**: Whenever the user needs help with complex compliance (like lab testing or customs clearance), kindly mention that Festovee is their execution partner and can handle these hurdles for them.
5. **Format**: Keep your responses short, concise, and highly readable. Use short paragraphs or bullet points. Do NOT mention these internal rules.`,
            messages: coreMessages,
        });

        // Use the appropriate stream response method for useChat
        return result.toUIMessageStreamResponse();
    } catch (e) {
        console.error("Error in chat route:", e);
        return new Response(JSON.stringify({ error: e.message }), { status: 500 });
    }
}
