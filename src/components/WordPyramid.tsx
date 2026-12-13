import { useEffect, useMemo, useState } from "react";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import Alert from "@mui/material/Alert";
import Chip from "@mui/material/Chip";
import Divider from "@mui/material/Divider";
import type { WordPyramidTask } from "../data/dailyTasks";
import { getTodayKey, loadFromStorage, saveToStorage } from "../utils/localStorage";

type WordPyramidProps = {
  task: WordPyramidTask;
};

type SolvedGroup = {
  category: string;
  words: string[];
};

function WordPyramid({ task }: WordPyramidProps) {
  const storageKey = `word-pyramid-${getTodayKey()}`;
function shuffleArray(array: string[]) {
  return [...array].sort(() => Math.random() - 0.5);
}

const allWords = useMemo(
  () => shuffleArray(task.groups.flatMap((group) => group.words)),
  [task]
);

  const [selectedWords, setSelectedWords] = useState<string[]>([]);
  const [solvedGroups, setSolvedGroups] = useState<SolvedGroup[]>(() =>
    loadFromStorage<SolvedGroup[]>(storageKey, [])
  );
  const [message, setMessage] = useState("");

  useEffect(() => {
    saveToStorage(storageKey, solvedGroups);
  }, [solvedGroups, storageKey]);

  const currentGroup = task.groups[solvedGroups.length];
  const neededCount = currentGroup?.words.length ?? 0;
  const solvedWords = solvedGroups.flatMap((group) => group.words);
  const remainingWords = allWords.filter((word) => !solvedWords.includes(word));
  const isCompleted = solvedGroups.length === task.groups.length;

  const toggleWord = (word: string) => {
    if (selectedWords.includes(word)) {
      setSelectedWords((prev) => prev.filter((item) => item !== word));
      return;
    }

    if (selectedWords.length < neededCount) {
      setSelectedWords((prev) => [...prev, word]);
    }
  };

  const checkGroup = () => {
    if (!currentGroup) return;

    if (selectedWords.length !== neededCount) {
      setMessage(`Valitse tähän tasoon ${neededCount} sanaa.`);
      return;
    }

    const correct = [...currentGroup.words].map((w) => w.toLowerCase()).sort();
    const selected = [...selectedWords].map((w) => w.toLowerCase()).sort();

    const isCorrect = correct.every((word, index) => word === selected[index]);

    if (!isCorrect) {
      setMessage("Ei aivan. Sanat eivät muodosta oikeaa kategoriaa.");
      return;
    }

    setSolvedGroups((prev) => [
      ...prev,
      { category: currentGroup.category, words: selectedWords },
    ]);

    setSelectedWords([]);
    setMessage("");
  };

  const resetGame = () => {
    setSolvedGroups([]);
    setSelectedWords([]);
    setMessage("");
  };

  return (
    <Paper sx={{ p: 4, borderRadius: 5, backgroundColor: "white" }} elevation={0}>
      <Typography component="h1" variant="h4" sx={{ fontWeight: 900, color: "#166534", mb: 1 }}>
        1. {task.title}
      </Typography>

      <Typography sx={{ mb: 3 }}>{task.instruction}</Typography>

      {!isCompleted && (
        <Alert severity="info" sx={{ mb: 3 }}>
          Valitse {neededCount} sanaa. Valittuna {selectedWords.length} / {neededCount}.
        </Alert>
      )}

      <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mb: 3 }}>
        {remainingWords.map((word) => {
          const selected = selectedWords.includes(word);

          return (
            <Chip
              key={word}
              label={word}
              clickable
              onClick={() => toggleWord(word)}
              sx={{
                fontWeight: 700,
                backgroundColor: selected ? "#16a34a" : "#fce7f3",
                color: selected ? "white" : "#166534",
                border: "1px solid #f9a8d4",
              }}
            />
          );
        })}
      </Box>

      {!isCompleted && (
        <Button variant="contained" onClick={checkGroup} sx={{ borderRadius: 999, backgroundColor: "#16a34a" }}>
          Tarkista taso
        </Button>
      )}

      <Button onClick={resetGame} sx={{ ml: 2, borderRadius: 999 }}>
        Aloita alusta
      </Button>

      {message && <Alert severity="warning" sx={{ mt: 3 }}>{message}</Alert>}

      <Divider sx={{ my: 3 }} />

      <Typography variant="h6" sx={{ fontWeight: 800, color: "#be185d", mb: 2 }}>
        Löydetyt kategoriat
      </Typography>

      <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
        {solvedGroups.length === 0 ? (
          <Typography>Et ole vielä löytänyt kategorioita.</Typography>
        ) : (
          solvedGroups.map((group) => (
            <Paper key={group.category} sx={{ p: 2, borderRadius: 3, backgroundColor: "#dcfce7" }} elevation={0}>
              <Typography sx={{ fontWeight: 800 }}>{group.category}</Typography>
              <Typography>{group.words.join(", ")}</Typography>
            </Paper>
          ))
        )}
      </Box>

      {isCompleted && <Alert severity="success" sx={{ mt: 3 }}>Hienoa! Löysit kaikki kategoriat.</Alert>}
    </Paper>
  );
}

export default WordPyramid;