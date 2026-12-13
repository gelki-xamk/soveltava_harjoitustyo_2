// Toteutettu ChatGPT:n avulla.
// Tietovisakysymykset haetaan REST API:n kautta.

import { useEffect, useState } from "react";
import DailyQuiz from "../components/DailyQuiz";
import type { QuizQuestion } from "../data/dailyTasks";
import Typography from "@mui/material/Typography";
import Alert from "@mui/material/Alert";

function QuizPage() {

  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {

    const fetchQuestions = async () => {
      try {
        const response = await fetch(
          "http://localhost:3102/api/questions"
        );

        if (!response.ok) {
          throw new Error("Kysymysten hakeminen epäonnistui.");
        }

        const data = await response.json();
        setQuestions(data);

      } catch {
        setError("Tietovisakysymysten hakeminen epäonnistui.");
      } finally {
        setLoading(false);
      }
    };

    fetchQuestions();

  }, []);

  if (loading) {
    return <Typography>Ladataan kysymyksiä...</Typography>;
  }

  if (error) {
    return <Alert severity="error">{error}</Alert>;
  }

  if (questions.length === 0) {
    return <Alert severity="info">Ei kysymyksiä saatavilla.</Alert>;
  }

  return <DailyQuiz questions={questions} />;

}

export default QuizPage;