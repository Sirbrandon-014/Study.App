import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import OpenAI from "openai";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
});

app.post("/ask", async (req, res) => {
    const { question } = req.body;

    try {
        const response = await client.chat.completions.create({
            model: "gpt-4o-mini",
            messages: [
                { role: "system", content: "You are a helpful study assistant." },
                { role: "user", content: question }
            ]
        });

        res.json({ answer: response.choices[0].message.content });
    } catch (err) {
        res.status(500).json({ error: "Error" });
    }
});

app.listen(3000, () => console.log("Server running on port 3000"));