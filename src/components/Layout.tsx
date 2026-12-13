import Container from "@mui/material/Container";
import Box from "@mui/material/Box";
import { Outlet } from "react-router-dom";
import Navigation from "./Navigation";

function Layout() {
  return (
    <>
      <Navigation />
      <Container maxWidth="md">
        <Box sx={{ py: 4 }}>
          <Outlet />
        </Box>
      </Container>
    </>
  );
}

export default Layout;