import LogicPuzzle from "../components/LogicPuzzle";
import { getDailyIndex, logicTasks } from "../data/dailyTasks";

function LogicPage() {
  const task = logicTasks[getDailyIndex(logicTasks.length)];
  return <LogicPuzzle task={task} />;
}

export default LogicPage;