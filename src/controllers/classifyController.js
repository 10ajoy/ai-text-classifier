import { classifyWithAI } from "../services/aiService.js";

export const classifyText = async (req, res) => {
  try {
    if (!req.body.text) {
      return res.status(400).json({ error: "Text is required" });
    }

    const result = await classifyWithAI(req.body.text);
    res.json(result);
  } catch (err) {
    console.error("Controller Error:", err);
    res.status(500).json({ error: "AI classification failed" });
  }
};
