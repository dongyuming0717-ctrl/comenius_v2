import { streamText } from "ai";
import { models } from "@/lib/ai";

export async function POST(req: Request) {
  const { question, options, answer, topic } = await req.json();

  if (!question) return Response.json({ error: "Question required" }, { status: 400 });

  const prompt = `You are an expert CIE IGCSE Economics (0455) tutor. Explain the following question in detail.

Topic: ${topic || "Economics"}
Question: ${question}
${options ? `Options: ${JSON.stringify(options)}` : ""}
${answer !== undefined ? `Correct answer: ${String.fromCharCode(65 + answer)}` : ""}

Please provide:
1. Step-by-step reasoning to arrive at the correct answer
2. Why each wrong option is incorrect
3. Key economic concepts the student should review
4. A similar practice question (if applicable)

Use clear, student-friendly language. Include relevant formulas where appropriate (use $LaTeX$ notation).`;

  const result = streamText({ model: models.smart, prompt });
  return result.toTextStreamResponse();
}
