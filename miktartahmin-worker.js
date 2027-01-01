const ALLOWED_ORIGINS = ["https://hasatkoprusu.com"];
const MODEL = "gemini-3.5-flash-lite";

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const allowOrigin = ALLOWED_ORIGINS.includes(origin) ? origin : ALLOWED_ORIGINS[0];
    const corsHeaders = {
      "Access-Control-Allow-Origin": allowOrigin,
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Vary": "Origin",
    };

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders });
    }
    if (request.method !== "POST") {
      return jsonResponse({ error: "Method not allowed" }, 405, corsHeaders);
    }
    if (!env.GEMINI_API_KEY) {
      return jsonResponse({ error: "GEMINI_API_KEY is not configured" }, 500, corsHeaders);
    }

    try {
      const body = await request.json();
      const imageBase64 = typeof body.imageBase64 === "string" ? body.imageBase64 : "";
      const mimeType = typeof body.mimeType === "string" ? body.mimeType : "";
      const targetItem = typeof body.targetItem === "string" ? body.targetItem.trim() : "";
      if (!imageBase64 || !mimeType) {
        return jsonResponse({ error: "Missing image data" }, 400, corsHeaders);
      }

      const itemInstruction = targetItem
        ? `Yalnızca görüntüdeki ${targetItem} nesnelerini say.`
        : "Görüntüdeki ana ürün türünü belirle ve görünen nesneleri say.";
      const geminiUrl =
        `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent` +
        `?key=${encodeURIComponent(env.GEMINI_API_KEY)}`;
      const geminiPayload = {
        contents: [{
          parts: [
            {
              text: `${itemInstruction} Görünen her nesneyi yalnızca bir kez say; kısmen örtülmüş ama seçilebilen nesneleri de dahil et. Ağırlık tahmini yapma ve görünmeyen nesneleri sayma. Nesneleri tam olarak saymak mümkün değilse en iyi tahminini ver ve güven düzeyini düşür. "item_detected" alanında nesneleri Türkçe adlandır. "notes" alanında sayımı kısaca Türkçe açıkla. Tüm metinsel yanıtları Türkçe ver.`,
            },
            { inlineData: { mimeType, data: imageBase64 } },
          ],
        }],
        generationConfig: {
          temperature: 0,
          responseMimeType: "application/json",
          responseSchema: {
            type: "OBJECT",
            properties: {
              item_detected: { type: "STRING" },
              notes: { type: "STRING" },
              predicted_quantity: { type: "INTEGER" },
              confidence: { type: "STRING", enum: ["yüksek", "orta", "düşük"] },
            },
            required: ["item_detected", "notes", "predicted_quantity", "confidence"],
          },
        },
      };

      const apiRes = await fetch(geminiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(geminiPayload),
      });
      const apiData = await apiRes.json();
      if (!apiRes.ok) {
        console.error("Gemini API request failed", apiRes.status, apiData.error);
        return jsonResponse(
          { error: apiData.error?.message || "Gemini API error" },
          502,
          corsHeaders,
        );
      }

      const rawText = apiData.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!rawText) {
        console.error("Gemini returned no candidate text", apiData.promptFeedback);
        return jsonResponse({ error: "Gemini returned no count" }, 502, corsHeaders);
      }
      const prediction = JSON.parse(rawText);
      if (!Number.isInteger(prediction.predicted_quantity) || prediction.predicted_quantity < 0) {
        return jsonResponse({ error: "Gemini returned an invalid object count" }, 502, corsHeaders);
      }

      return jsonResponse(prediction, 200, corsHeaders);
    } catch (err) {
      console.error("Worker failed to process image", err);
      return jsonResponse({ error: err.message || "Worker failed to process image" }, 500, corsHeaders);
    }
  },
};

function jsonResponse(data, status, headers) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { ...headers, "Content-Type": "application/json" },
  });
}
