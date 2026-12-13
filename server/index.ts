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

// Toteutettu ChatGPT:n avulla.
// Haetaan tietovisakysymykset tietokannasta.

app.get("/api/questions", async (req, res) => {
    try {
        const questions = await prisma.quizQuestion.findMany({
            orderBy: {
                id: "asc"
            }
        });

        res.status(200).json(questions);

    } catch (error) {
        res.status(500).json({
            virhe: "Kysymysten hakeminen epäonnistui."
        });
    }
});

// Toteutettu ChatGPT:n avulla.
// Tarkistetaan ja tallennetaan tietovisan tulos.

app.post("/api/results", async (req, res) => {

    const { playerName, score, maxScore } = req.body ?? {};
    console.log("Body:", req.body);
console.log("playerName:", playerName, typeof playerName);
console.log("score:", score, typeof score);
console.log("maxScore:", maxScore, typeof maxScore);

    if (
        typeof playerName !== "string" ||
        playerName.trim().length === 0 ||
        playerName.trim().length > 50 ||
        !Number.isInteger(score) ||
        !Number.isInteger(maxScore) ||
        maxScore <= 0 ||
        score < 0 ||
        score > maxScore
    ) {
        return res.status(400).json({
            virhe: "Virheelliset pelituloksen tiedot."
        });
    }

    try {
        const result = await prisma.gameResult.create({
            data: {
                playerName: playerName.trim(),
                score,
                maxScore
            }
        });

        res.status(201).json(result);

    } catch (error) {
        console.error("Tallennusvirhe:", error);

        res.status(500).json({
            virhe: "Tuloksen tallentaminen epäonnistui."
        });
    }
});

// Toteutettu ChatGPT:n avulla.
// Haetaan tallennetut pelitulokset uusimmasta vanhimpaan.

app.get("/api/results", async (req, res) => {
    try {
        const results = await prisma.gameResult.findMany({
            orderBy: {
                playedAt: "desc"
            }
        });

        res.status(200).json(results);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            virhe: "Pelitulosten hakeminen epäonnistui."
        });
    }
});

app.listen(PORT, () => {
    console.log(`Palvelin käynnissä portissa ${PORT}`);
});