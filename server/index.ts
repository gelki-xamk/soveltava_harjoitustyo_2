// Toteutettu ChatGPT:n avulla.

import express from "express";
import cors from "cors";
import { prisma } from "./lib/prisma.js";

const app = express();
const PORT = 3102;

// Sallitaan paikallisen React-sovelluksen pyynnöt.
app.use(cors({
    origin: "http://localhost:5173"
}));

// Mahdollistetaan JSON-muotoisten pyyntöjen käsittely.
app.use(express.json());

// Palvelimen toiminnan testaaminen.
app.get("/api", (req, res) => {
    res.json({
        viesti: "Päivän pähkäilyt API toimii!"
    });
});

// Tietokantayhteyden testaaminen.
app.get("/api/test", async (req, res) => {
    try {
        const maara = await prisma.quizQuestion.count();

        res.json({
            viesti: "Tietokantayhteys toimii!",
            kysymyksia: maara
        });
    } catch (error) {
        res.status(500).json({
            virhe: "Tietokantayhteys epäonnistui."
        });
    }
});

app.listen(PORT, () => {
    console.log(`Palvelin käynnissä portissa ${PORT}`);
});