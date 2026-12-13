import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import { useNavigate } from "react-router-dom";

function HomePage() {
  const navigate = useNavigate();

  const cards = [
    {
      title: "Sanapyramidi",
      text: "Päättele kategoriat ja yhdistä sanat oikeisiin ryhmiin.",
      path: "/sanapyramidi",
      emoji: "🧩",
      color: "#86efac",
    },
    {
      title: "Tietovisa",
      text: "Vastaa päivän kysymyksiin yksi kerrallaan ja kerää pisteitä.",
      path: "/tietovisa",
      emoji: "⚡",
      color: "#f9a8d4",
    },
    {
      title: "Logiikka",
      text: "Ratkaise päättelytehtävä vihjeiden perusteella.",
      path: "/logiikka",
      emoji: "🧠",
      color: "#c4b5fd",
    },
    {
      title: "Sananetsintä",
      text: "Etsi ruudukosta sanat. Kaikki kirjaimet käytetään.",
      path: "/sananetsinta",
      emoji: "🔎",
      color: "#fde68a",
    },
  ];

  return (
    <Box>
      <Paper
        sx={{
          position: "relative",
          overflow: "hidden",
          minHeight: 430,
          p: { xs: 4, md: 7 },
          borderRadius: 8,
          mb: 4,
          background:
            'linear-gradient(135deg, rgba(33,20,95,0.86), rgba(190,24,93,0.55)), url("https://plus.unsplash.com/premium_photo-1731439886498-d09d6472dfb3?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D")',
          backgroundSize: "cover",
          backgroundPosition: "center",
          color: "white",
          boxShadow: "0 30px 80px rgba(0,0,0,0.28)",
        }}
        elevation={0}
      >
        <Box
          sx={{
            position: "absolute",
            width: 220,
            height: 220,
            borderRadius: "45% 55% 60% 40%",
            backgroundColor: "#86efac",
            right: -55,
            top: -45,
            opacity: 0.95,
          }}
        />

        <Box
          sx={{
            position: "absolute",
            width: 160,
            height: 160,
            borderRadius: "60% 40% 45% 55%",
            backgroundColor: "#f9a8d4",
            left: -40,
            bottom: -35,
            opacity: 0.9,
          }}
        />

        <Box sx={{ position: "relative", zIndex: 1, maxWidth: 760 }}>
          <Chip
            label="Uudet tehtävät joka päivä"
            sx={{
              mb: 3,
              backgroundColor: "#86efac",
              color: "#14532d",
              fontWeight: 900,
            }}
          />

          <Typography
            component="h1"
            sx={{
              fontFamily: "'Saira Stencil One', sans-serif",
              fontSize: { xs: "3.4rem", md: "6rem" },
              lineHeight: 0.95,
              letterSpacing: 1,
              mb: 3,
              textShadow: "0 8px 28px rgba(0,0,0,0.32)",
            }}
          >
            Päivän pähkäilyt
          </Typography>

          <Typography
            component="p"
            sx={{
              fontSize: { xs: "1.1rem", md: "1.35rem" },
              maxWidth: 680,
              lineHeight: 1.6,
              fontWeight: 500,
            }}
          >
            Neljä värikästä aivojumppaa: sanaryhmittelyä, tietovisaa, loogista
            päättelyä ja sananetsintää.
          </Typography>
        </Box>
      </Paper>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
          gap: 3,
        }}
      >
        {cards.map((card) => (
          <Paper
            key={card.title}
            sx={{
              p: 3,
              borderRadius: 6,
              position: "relative",
              overflow: "hidden",
              backgroundColor: "rgba(255,255,255,0.92)",
              border: "2px solid rgba(255,255,255,0.55)",
              boxShadow: "0 18px 44px rgba(0,0,0,0.18)",
              transition: "transform 0.2s ease, box-shadow 0.2s ease",
              "&:hover": {
                transform: "translateY(-4px)",
                boxShadow: "0 24px 60px rgba(0,0,0,0.24)",
              },
            }}
            elevation={0}
          >
            <Box
              sx={{
                position: "absolute",
                width: 120,
                height: 120,
                borderRadius: "50%",
                backgroundColor: card.color,
                right: -25,
                top: -25,
              }}
            />

            <Box sx={{ position: "relative", zIndex: 1 }}>
              <Typography sx={{ fontSize: "2.6rem", mb: 1 }}>{card.emoji}</Typography>

              <Typography
                component="h2"
                variant="h5"
                sx={{
                  fontWeight: 900,
                  color: "#21145f",
                  mb: 1,
                }}
              >
                {card.title}
              </Typography>

              <Typography component="p" sx={{ mb: 3, color: "#4b5563" }}>
                {card.text}
              </Typography>

              <Button
                variant="contained"
                onClick={() => navigate(card.path)}
                sx={{
                  borderRadius: 999,
                  px: 3,
                  py: 1.2,
                  textTransform: "none",
                  backgroundColor: "#21145f",
                  fontWeight: 900,
                  "&:hover": {
                    backgroundColor: "#3b1d8f",
                  },
                }}
              >
                Avaa tehtävä
              </Button>
            </Box>
          </Paper>
        ))}
      </Box>
    </Box>
  );
}

export default HomePage;