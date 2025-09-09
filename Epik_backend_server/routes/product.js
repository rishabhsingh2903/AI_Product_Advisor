const express = require("express");
const { generatePrompt, generateResponse } = require("../api/geminiClient");
const router = express.Router();

router.post("/", async (req, res) => {
  const { userInput } = req.body;

  if (typeof userInput !== "string" || userInput.trim() === "") {
    return res
      .status(400)
      .json({ error: "userInput is required and must be a non-empty string." });
  }
  try {
    const prompt = generatePrompt(userInput);
    const products = await generateResponse(prompt);
    // console.log("*-----------*---------------*");
    // console.log(products);
    return res.status(200).json(products);
  } catch (error) {
    console.error("Error generating response:", error);
    return res.status(500).json({ error: "Internal server error." });
  }
});
module.exports = router;
