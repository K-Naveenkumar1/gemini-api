
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
import readline from "node:readline/promises";

dotenv.config();

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log("Welcome to My AI Chatbot!");
console.log("Type exit to stop.\n");

async function chat() {

  while (true) {

    const topic = await rl.question("You: ");

    if (topic.toLowerCase() === "exit") {
      console.log("Bot: Goodbye!");
      break;
    }

    const response = await ai.interactions.create({
      model: "gemini-3.1-flash-lite",
      input: topic,
    });

    console.log("Bot:", response.output_text);
    console.log();

  }
  
  rl.close();
}

chat();
