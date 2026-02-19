require('dotenv').config();
const express = require('express');
const { GoogleGenerativeAI } = require("@google/generative-ai");

const app = express();
const port = 3000;

// Konfigurasi Gemini
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

app.get('/', async (req, res) => {
    try {
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
        
        // Di sini kita akan memasukkan prompt/instruksi dari AI Studio
        const prompt = "Halo Gemini, berikan sapaan singkat untuk pengguna website saya.";
        
        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();
        
        res.send(`<h1>Hasil dari Gemini:</h1><p>${text}</p>`);
    } catch (error) {
        res.status(500).send("Terjadi kesalahan: " + error.message);
    }
});

app.listen(port, () => {
    console.log(`Aplikasi berjalan di http://localhost:${port}`);
});