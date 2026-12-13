import { useEffect, useState } from "react";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import Radio from "@mui/material/Radio";
import RadioGroup from "@mui/material/RadioGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import Button from "@mui/material/Button";
import Alert from "@mui/material/Alert";
import type { LogicTask } from "../data/dailyTasks";
import { getTodayKey, loadFromStorage, saveToStorage } from "../utils/localStorage";

type LogicPuzzleProps = {
  task: LogicTask;
};

type LogicState = {
  answer: string;
  checked: boolean;
};

function LogicPuzzle({ task }: LogicPuzzleProps) {
  const storageKey = `logic-${getTodayKey()}`;

  const [state, setState] = useState<LogicState>(() =>
    loadFromStorage(storageKey, { answer: "", checked: false })
  );

  useEffect(() => {
    saveToStorage(storageKey, state);
  }, [state, storageKey]);

  const isCorrect = state.answer === task.correctAnswer;

  return (
    <Paper sx={{ p: 4, borderRadius: 5, backgroundColor: "white" }} elevation={0}>
      <Typography variant="h4" sx={{ fontWeight: 900, color: "#166534", mb: 1 }}>
        3. Looginen päättely
      </Typography>

      <Typography variant="h6" sx={{ fontWeight: 800, mb: 1 }}>
        {task.title}
      </Typography>

      <Typography sx={{ mb: 2 }}>{task.description}</Typography>

      <Typography sx={{ fontWeight: 800, mb: 1 }}>{task.question}</Typography>

      <RadioGroup
        value={state.answer}
        onChange={(event) =>
          setState({ answer: event.target.value, checked: false })
        }
      >
        {task.options.map((option) => (
          <FormControlLabel key={option} value={option} control={<Radio />} label={option} />
        ))}
      </RadioGroup>

      <Button
        variant="contained"
        onClick={() => setState((prev) => ({ ...prev, checked: true }))}
        disabled={!state.answer}
        sx={{ mt: 2, borderRadius: 999, backgroundColor: "#16a34a" }}
      >
        Tarkista
      </Button>

      {state.checked && (
        <Alert severity={isCorrect ? "success" : "error"} sx={{ mt: 3 }}>
          {isCorrect ? "Oikein!" : `Ei aivan. Oikea vastaus on: ${task.correctAnswer}.`}
        </Alert>
      )}
    </Paper>
  );
}

export default LogicPuzzle;