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
    TableRow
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

            {results.length > 0 && (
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
                            {results.map((result) => (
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