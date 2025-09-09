const { GoogleGenAI, Type } = require("@google/genai");
const FileSystem = require("fs");

const ai = new GoogleGenAI({ apiKey: `${process.env.GEMINI_API_KEY}` });

async function generateResponse(prompt) {
  const resp = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
    config: {
      thinkingConfig: {
        thinkingBudget: -1,
        includeThoughts: true,
      },
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            brand: {
              type: Type.STRING,
            },
            product_name: {
              type: Type.STRING,
            },
            price: {
              type: Type.INTEGER,
            },
            category: {
              type: Type.STRING,
            },
            description: {
              type: Type.STRING,
            },
          },
          propertyOrdering: [
            "brand",
            "product_name",
            "price",
            "category",
            "description",
          ],
        },
      },
    },
  });
  //code for printing the thought summary
  // for (const part of resp.candidates[0].content.parts) {
  //   if (!part.text) {
  //     continue;
  //   } else if (part.thought) {
  //     console.log("Thoughts summary:");
  //     console.log(part.text);
  //   } else {
  //     console.log("Answer:");
  //     console.log(part.text);
  //   }
  // }

  return JSON.parse(resp.text);
}

function generatePrompt(inputText) {
  const jsonFilePath = `${process.env.DATABASE_PATH}`;
  const jsonContent = FileSystem.readFileSync(jsonFilePath, "utf-8");
  const prompt = `
  Analyze the user's query and compare it with the given product descriptions. 

  User Query:
  ${inputText}

  Product Data (JSON):
  ${jsonContent}

  Instructions:
  1. Understand the intent/need from the user query.
  2. Compare it against the product descriptions.
  3. If the match percentage is greater than 90%, include those products in the result.
  4. Only return the most relevant products.
  5. If no product matches, return an empty JSON.

  Expected Output:
  - Return a valid JSON array of matching products.
  - Do not include any extra text or explanation.
  `;

  return prompt;
}

module.exports = { generatePrompt, generateResponse };
