import { useEffect, useState } from "react";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import Radio from "@mui/material/Radio";
import RadioGroup from "@mui/material/RadioGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import Button from "@mui/material/Button";
import Alert from "@mui/material/Alert";
import LinearProgress from "@mui/material/LinearProgress";
import Box from "@mui/material/Box";
import type { QuizQuestion } from "../data/dailyTasks";
import { getTodayKey, loadFromStorage, saveToStorage } from "../utils/localStorage";

type DailyQuizProps = {
  questions: QuizQuestion[];
};

type QuizState = {
  currentIndex: number;
  selectedAnswer: string;
  hasAnswered: boolean;
  score: number;
  finished: boolean;
};

const initialQuizState: QuizState = {
  currentIndex: 0,
  selectedAnswer: "",
  hasAnswered: false,
  score: 0,
  finished: false,
};

function DailyQuiz({ questions }: DailyQuizProps) {
  const storageKey = `daily-quiz-${getTodayKey()}`;

  const [quizState, setQuizState] = useState<QuizState>(() =>
    loadFromStorage(storageKey, initialQuizState)
  );

  useEffect(() => {
    saveToStorage(storageKey, quizState);
  }, [quizState, storageKey]);

  const currentQuestion = questions[quizState.currentIndex];
  const progress = ((quizState.currentIndex + 1) / questions.length) * 100;

  const checkAnswer = () => {
    if (!quizState.selectedAnswer || !currentQuestion) return;

    const isCorrect = quizState.selectedAnswer === currentQuestion.correctAnswer;

    setQuizState((prev) => ({
      ...prev,
      hasAnswered: true,
      score: isCorrect ? prev.score + 1 : prev.score,
    }));
  };

  const nextQuestion = () => {
    const isLast = quizState.currentIndex === questions.length - 1;

    if (isLast) {
      setQuizState((prev) => ({ ...prev, finished: true }));
      return;
    }

    setQuizState((prev) => ({
      ...prev,
      currentIndex: prev.currentIndex + 1,
      selectedAnswer: "",
      hasAnswered: false,
    }));
  };

  const resetQuiz = () => {
    setQuizState(initialQuizState);
  };

  if (quizState.finished) {
    return (
      <Paper sx={{ p: 4, borderRadius: 5, backgroundColor: "white" }} elevation={0}>
        <Typography variant="h4" sx={{ fontWeight: 900, color: "#be185d", mb: 2 }}>
          2. Päivän tietovisa
        </Typography>

        <Alert severity="success" sx={{ mb: 3 }}>
          Tietovisa valmis! Sait {quizState.score} / {questions.length} oikein.
        </Alert>

        <Button variant="contained" onClick={resetQuiz} sx={{ borderRadius: 999, backgroundColor: "#db2777" }}>
          Aloita uudelleen
        </Button>
      </Paper>
    );
  }

  const isCorrect = quizState.selectedAnswer === currentQuestion.correctAnswer;

  return (
    <Paper sx={{ p: 4, borderRadius: 5, backgroundColor: "white" }} elevation={0}>
      <Typography variant="h4" sx={{ fontWeight: 900, color: "#be185d", mb: 1 }}>
        2. Päivän tietovisa
      </Typography>

      <Typography sx={{ mb: 2 }}>
        Vastaa yhteen kysymykseen kerrallaan. Edistyminen tallentuu selaimeen.
      </Typography>

      <Typography sx={{ fontWeight: 700, mb: 1 }}>
        Kysymys {quizState.currentIndex + 1} / {questions.length}
      </Typography>

      <LinearProgress variant="determinate" value={progress} sx={{ mb: 3, height: 10, borderRadius: 999 }} />

      <Paper sx={{ p: 3, borderRadius: 4, backgroundColor: "#fdf2f8" }} elevation={0}>
        <Typography sx={{ fontWeight: 800, mb: 2 }}>
          {currentQuestion.question}
        </Typography>

        <RadioGroup
          value={quizState.selectedAnswer}
          onChange={(event) =>
            setQuizState((prev) => ({ ...prev, selectedAnswer: event.target.value }))
          }
        >
          {currentQuestion.options.map((option) => (
            <FormControlLabel
              key={option}
              value={option}
              disabled={quizState.hasAnswered}
              control={<Radio />}
              label={option}
            />
          ))}
        </RadioGroup>
      </Paper>

      {quizState.hasAnswered && (
        <Alert severity={isCorrect ? "success" : "error"} sx={{ mt: 3 }}>
          {isCorrect ? "Oikein!" : `Väärin. Oikea vastaus on: ${currentQuestion.correctAnswer}.`}
        </Alert>
      )}

      <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap", mt: 3 }}>
        {!quizState.hasAnswered ? (
          <Button
            variant="contained"
            disabled={!quizState.selectedAnswer}
            onClick={checkAnswer}
            sx={{ borderRadius: 999, backgroundColor: "#db2777" }}
          >
            Tarkista vastaus
          </Button>
        ) : (
          <Button
            variant="contained"
            onClick={nextQuestion}
            sx={{ borderRadius: 999, backgroundColor: "#16a34a" }}
          >
            Seuraava
          </Button>
        )}

        <Button onClick={resetQuiz} sx={{ borderRadius: 999 }}>
          Nollaa
        </Button>
      </Box>

      <Typography sx={{ mt: 2, color: "#6b7280" }}>
        Pisteet: {quizState.score} / {questions.length}
      </Typography>
    </Paper>
  );
}

export default DailyQuiz;