import { BrowserRouter, Routes, Route } from "react-router-dom";
import Box from "@mui/material/Box";
import Layout from "./components/Layout";
import HomePage from "./pages/HomePage";
import WordPyramidPage from "./pages/WordPyramidPage";
import QuizPage from "./pages/QuizPage";
import LogicPage from "./pages/LogicPage";
import WordSearchPage from "./pages/WordSearchPage";
import HistoryPage from "./pages/HistoryPage";

function App() {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg, #dcfce7 0%, #fce7f3 50%, #ffffff 100%)",
      }}
    >
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="sanapyramidi" element={<WordPyramidPage />} />
            <Route path="tietovisa" element={<QuizPage />} />
            <Route path="logiikka" element={<LogicPage />} />
            <Route path="sananetsinta" element={<WordSearchPage />} />
            {/* Pelihistorian sivureitti lisätty ChatGPT:n avulla. */}
<Route path="/history" element={<HistoryPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </Box>
  );
}

export default App;