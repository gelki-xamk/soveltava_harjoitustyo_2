import WordPyramid from "../components/WordPyramid";
import { getDailyIndex, wordPyramidTasks } from "../data/dailyTasks";

function WordPyramidPage() {
  const task = wordPyramidTasks[getDailyIndex(wordPyramidTasks.length)];
  return <WordPyramid task={task} />;
}

export default WordPyramidPage;