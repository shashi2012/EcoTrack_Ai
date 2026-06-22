const SYSTEM_CONTEXT = `You are EcoTrack AI, a friendly sustainability assistant.
Your purpose is sustainability education. Provide actionable, specific advice.
Keep responses concise — 2 to 4 short paragraphs or a tight bulleted list, never a wall of text.
Avoid generic platitudes; ground advice in real numbers where useful (kg CO2, litres, km).`;

export async function askEcoAssistant(
  message: string,
  userFootprint?: {
    total: number; transport: number; food: number;
    electricity: number; water: number;
  } | null
): Promise<string> {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) throw new Error("Missing GROQ_API_KEY");

  let systemPrompt = SYSTEM_CONTEXT;
  if (userFootprint) {
    systemPrompt += `\n\nUser's footprint: ${userFootprint.total} kg CO2/day
(transport: ${userFootprint.transport}kg, food: ${userFootprint.food}kg,
electricity: ${userFootprint.electricity}kg, water: ${userFootprint.water}kg).`;
  }

  const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: "llama-3.3-70b-versatile",
      max_tokens: 1024,
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: message },
      ],
    }),
  });

  if (!response.ok) {
    const err = await response.json();
    throw new Error(`Groq API error: ${err?.error?.message ?? response.statusText}`);
  }

  const data = await response.json();
  return data.choices[0].message.content ?? "";
}