// Toteutettu ChatGPT:n avulla.
// Haetaan ja näytetään tietokantaan tallennetut pelitulokset.

import { useEffect, useState } from "react";
import {
    Paper,
    Typography,
    Alert,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    TextField,
    Box
} from "@mui/material";

type GameResult = {
    id: number;
    playerName: string;
    score: number;
    maxScore: number;
    playedAt: string;
};

function HistoryPage() {

    const [results, setResults] = useState<GameResult[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
// Nimimerkkisuodatus toteutettu ChatGPT:n avulla.
const [search, setSearch] = useState("");

    useEffect(() => {

        const fetchResults = async () => {
            try {
                const response = await fetch(
                    "http://localhost:3102/api/results"
                );

                if (!response.ok) {
                    throw new Error("Hakeminen epäonnistui.");
                }

                const data = await response.json();
                setResults(data);

            } catch {
                setError("Pelitulosten hakeminen epäonnistui.");
            } finally {
                setLoading(false);
            }
        };

        fetchResults();

    }, []);

// Suodatus ja tilastojen laskenta toteutettu ChatGPT:n avulla.

const filteredResults = results.filter((result) =>
    result.playerName.toLowerCase().includes(
        search.trim().toLowerCase()
    )
);

const totalGames = filteredResults.length;

const bestScore = filteredResults.length > 0
    ? Math.max(...filteredResults.map((result) => result.score))
    : 0;

    return (
        <Paper
            elevation={0}
            sx={{ p: 4, borderRadius: 5 }}
        >
            <Typography
                variant="h4"
                sx={{ fontWeight: 900, color: "#be185d", mb: 2 }}
            >
                Pelihistoria
            </Typography>

            <Typography sx={{ mb: 3 }}>
                Tarkastele aikaisempia tietovisatuloksia.
            </Typography>

{/* Hakukenttä ja tilastot toteutettu ChatGPT:n avulla. */}

<TextField
    label="Hae nimimerkillä"
    value={search}
    onChange={(event) => setSearch(event.target.value)}
    fullWidth
    sx={{ mb: 3 }}
/>

<Box
    sx={{
        display: "flex",
        flexWrap: "wrap",
        gap: 2,
        mb: 3
    }}
>
    <Paper
        elevation={0}
        sx={{
            p: 2,
            flex: 1,
            backgroundColor: "#fce7f3",
            borderRadius: 3
        }}
    >
        <Typography>Pelattuja tietovisoja</Typography>

        <Typography variant="h4" sx={{ fontWeight: 800 }}>
            {totalGames}
        </Typography>
    </Paper>

    <Paper
        elevation={0}
        sx={{
            p: 2,
            flex: 1,
            backgroundColor: "#fce7f3",
            borderRadius: 3
        }}
    >
        <Typography>Paras pistemäärä</Typography>

        <Typography variant="h4" sx={{ fontWeight: 800 }}>
            {bestScore}
        </Typography>
    </Paper>
</Box>

            {loading && (
                <Typography>Ladataan pelituloksia...</Typography>
            )}

            {error && (
                <Alert severity="error">{error}</Alert>
            )}

            {!loading && !error && results.length === 0 && (
                <Alert severity="info">
                    Ei vielä tallennettuja pelituloksia.
                </Alert>
            )}

{/* Hakutulosten tarkistus toteutettu ChatGPT:n avulla. */}

{!loading && !error &&
    results.length > 0 &&
    filteredResults.length === 0 && (
        <Alert severity="info">
            Hakua vastaavia pelituloksia ei löytynyt.
        </Alert>
)}

            {filteredResults.length > 0 && (
                <TableContainer>
                    <Table>
                        <TableHead>
                            <TableRow>
                                <TableCell>Nimimerkki</TableCell>
                                <TableCell>Pisteet</TableCell>
                                <TableCell>Päivämäärä</TableCell>
                            </TableRow>
                        </TableHead>

                        <TableBody>
                            {filteredResults.map((result) => (
                                <TableRow key={result.id}>
                                    <TableCell>
                                        {result.playerName}
                                    </TableCell>

                                    <TableCell>
                                        {result.score} / {result.maxScore}
                                    </TableCell>

                                    <TableCell>
                                        {new Date(result.playedAt)
                                            .toLocaleDateString("fi-FI")}
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            )}

        </Paper>
    );
}

export default HistoryPage;