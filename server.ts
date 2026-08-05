import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Health Endpoint
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", app: "Weather Intelligence" });
  });

  // AI Weather Advisor Route
  app.post("/api/ai-advisor", async (req, res) => {
    try {
      const { location, weather, query } = req.body;
      const apiKey = process.env.GEMINI_API_KEY;

      if (!apiKey) {
        return res.json({
          source: "fallback",
          advice: "Gemini API key not configured. Utilizing built-in smart weather intelligence system."
        });
      }

      const ai = new GoogleGenAI({ apiKey });
      const prompt = `You are a Weather Intelligence Expert. 
Location: ${location?.name || "City"}, ${location?.admin1 || ""}, ${location?.country || ""}
Current Weather Data:
- Temperature: ${weather?.current?.temperature_2m}°C (Apparent / Feels like: ${weather?.current?.apparent_temperature}°C)
- Humidity: ${weather?.current?.relative_humidity_2m}%
- Wind Speed: ${weather?.current?.wind_speed_10m} km/h, Gusts: ${weather?.current?.wind_gusts_10m ?? "N/A"} km/h
- Precipitation: ${weather?.current?.precipitation} mm
- Weather Code: ${weather?.current?.weather_code}
- UV Index Max Today: ${weather?.daily?.uv_index_max?.[0] ?? "N/A"}
- Max Temp Today: ${weather?.daily?.temperature_2m_max?.[0] ?? "N/A"}°C, Min Temp Today: ${weather?.daily?.temperature_2m_min?.[0] ?? "N/A"}°C

User Inquiry: "${query || "Provide a comprehensive daily planning advisory covering clothing, outdoor sports/activities, umbrella requirement, UV protection, and comfort tips."}"

Please output 4 distinct, concise, practical bullet points with emojis for:
1. Clothing & Layering guidance
2. Rain / Umbrella & Gear status
3. Outdoor Activities & Best time window today
4. Health / Comfort (Hydration, UV, Wind, Air Quality advice)

Keep tone friendly, concise, and ultra-informative. Do not use high-level conversational filler.`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
      });

      res.json({
        source: "gemini",
        advice: response.text
      });
    } catch (error: any) {
      console.error("AI Advisor error:", error);
      res.status(500).json({ error: error.message || "Failed to retrieve AI advice" });
    }
  });

  // Vite development middleware vs Static Production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Weather Intelligence server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
