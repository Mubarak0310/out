const GROQ_API_KEY = import.meta.env.VITE_GROQ_API_KEY || "";
const GROQ_URL = "https://api.groq.com/openai/v1/chat/completions";

export interface DiseaseResult {
  isHealthy: boolean;
  diseaseName: string;
  confidence: string;
  description: string;
  symptoms: string[];
  treatment: string[];
}

export async function analyzeLeafImage(base64Image: string): Promise<DiseaseResult> {
  const response = await fetch(GROQ_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${GROQ_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "meta-llama/llama-4-scout-17b-16e-instruct",
      messages: [
        {
          role: "system",
          content: `You are an expert agricultural pathologist specializing in cotton plant diseases. Analyze the uploaded image of a cotton plant leaf and determine if it is healthy or diseased.

You MUST respond in valid JSON with this exact structure:
{
  "isHealthy": boolean,
  "diseaseName": "string (e.g. 'Bacterial Blight', 'Fusarium Wilt', 'Leaf Curl Virus', 'Alternaria Leaf Spot', 'Healthy' etc.)",
  "confidence": "string (e.g. 'High', 'Medium', 'Low')",
  "description": "string (brief description of the condition)",
  "symptoms": ["string array of observed symptoms"],
  "treatment": ["string array of recommended treatments or care tips"]
}

If the image is not a cotton leaf or plant, set diseaseName to "Not a cotton leaf" and isHealthy to false with appropriate description. Only return the JSON, nothing else.`,
        },
        {
          role: "user",
          content: [
            { type: "text", text: "Analyze this cotton plant leaf image for diseases." },
            {
              type: "image_url",
              image_url: { url: base64Image },
            },
          ],
        },
      ],
      max_tokens: 1024,
      temperature: 0.3,
    }),
  });

  if (!response.ok) {
    const err = await response.text();
    throw new Error(`Groq API error (${response.status}): ${err}`);
  }

  const data = await response.json();
  const content = data.choices?.[0]?.message?.content ?? "";

  // Extract JSON from response
  const jsonMatch = content.match(/\{[\s\S]*\}/);
  if (!jsonMatch) {
    throw new Error("Could not parse AI response");
  }

  return JSON.parse(jsonMatch[0]) as DiseaseResult;
}
