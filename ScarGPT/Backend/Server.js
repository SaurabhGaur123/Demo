// C:\VS Code\ScarGPT\backend\Server.js
require('dotenv').config();
const { GoogleGenerativeAI } = require("@google/generative-ai");

// --- INITIALIZATION ---
const apiKey = process.env.GEMINI_API_KEY;
if (!apiKey) {
  console.error("ERROR: GEMINI_API_KEY is not set in your .env file.");
  process.exit(1);
}

const genAI = new GoogleGenerativeAI(apiKey);

async function runTest() {
  try {
    console.log("Attempting to get the model...");
   const model = genAI.getGenerativeModel({
  model: "gemini-2.5-flash"
});

    const prompt = "Just tell me the Full form of GPT";

    console.log("Sending prompt to Gemini...");

    const result = await model.generateContent({
      contents: [
        {
          role: "user",
          parts: [{ text: prompt }]
        }
      ]
    });

    const response = result.response;
    const text = response.text();

    console.log("\n✅ --- Gemini's Response --- ✅");
    console.log(text);
    console.log("---------------------------------\n");
    console.log("🎉 API key test was successful! 🎉");

  } catch (error) {
    console.error("\n❌ [ERROR] The API call failed. Details below: ❌");
    console.error("--------------------------------------------------");
    
    if (error.message) console.error("Error Message:", error.message);
    if (error.response) console.error("API Response:", error.response.data);

    console.error("--------------------------------------------------");
  }
}

runTest();
