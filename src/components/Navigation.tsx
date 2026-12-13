import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import { useLocation, useNavigate } from "react-router-dom";

function Navigation() {
  const navigate = useNavigate();
  const location = useLocation();

const navItems = [
    { label: "Etusivu", path: "/" },
    { label: "Sanapyramidi", path: "/sanapyramidi" },
    { label: "Tietovisa", path: "/tietovisa" },
    { label: "Logiikka", path: "/logiikka" },
    { label: "Sananetsintä", path: "/sananetsinta" },
    // Pelihistorian navigaatiolinkki lisätty ChatGPT:n avulla.
    { label: "Pelihistoria", path: "/history" },
];

  return (
    <AppBar
      position="static"
      elevation={0}
      sx={{
        background: "transparent",
        boxShadow: "none",
        pt: 2,
      }}
    >
      <Toolbar
        sx={{
          mx: "auto",
          width: "min(1100px, calc(100% - 32px))",
          borderRadius: 999,
          backgroundColor: "rgba(255,255,255,0.14)",
          backdropFilter: "blur(16px)",
          border: "1px solid rgba(255,255,255,0.25)",
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          justifyContent: "space-between",
          gap: 2,
          py: 1.5,
        }}
      >
        <Typography
          component="div"
          sx={{
            fontFamily: "'Saira Stencil One', sans-serif",
            fontSize: { xs: "1.5rem", md: "2rem" },
            color: "pink",
            letterSpacing: 1,
          }}
        >
          Päivän pähkäilyt
        </Typography>

        <Box sx={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 1 }}>
          {navItems.map((item) => {
            const active = location.pathname === item.path;

            return (
              <Button
                key={item.path}
                onClick={() => navigate(item.path)}
                sx={{
                  borderRadius: 999,
                  px: 2,
                  fontWeight: 800,
                  textTransform: "none",
                  color: active ? "#111827" : "#fefce8",
                  backgroundColor: active
  ? "#f9a8d4"
  : "rgba(0,0,0,0.22)",
                  border: "1px solid rgba(255,255,255,0.28)",
                  "&:hover": {
                    backgroundColor: active ? "#f472b6" : "rgba(255,255,255,0.22)",
                  },
                }}
              >
                {item.label}
              </Button>
            );
          })}
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default Navigation;