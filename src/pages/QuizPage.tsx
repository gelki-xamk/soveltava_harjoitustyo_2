import DailyQuiz from "../components/DailyQuiz";
import { getDailyIndex, quizTasks } from "../data/dailyTasks";

function QuizPage() {
  const questions = quizTasks[getDailyIndex(quizTasks.length)];
  return <DailyQuiz questions={questions} />;
}

export default QuizPage;