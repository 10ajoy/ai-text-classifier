import dotenv from "dotenv";
dotenv.config();
const config = {
  huggingface: {
    apiKey: process.env.HF_API_KEY,
    baseUrl:
      "https://router.huggingface.co/hf-inference/models/facebook/bart-large-mnli",
    labels: ["Complaint", "Query", "Feedback", "Other"],
    timeout: 30000,
  },
};

export default config;
