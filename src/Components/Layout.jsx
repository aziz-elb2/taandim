import Container from "@mui/material/Container";
import { Outlet } from "react-router-dom";
import Navigation from "./Navigation";
import Paper from "@mui/material/Paper";

const Layout = () => {
  return (
    <>
      <Container className="mb-20">
        <Outlet />
      </Container>

     

      <Paper
        sx={{ position: "fixed", bottom: 0, left: 0, right: 0 }}
        elevation={3}
      >
        <Navigation />
      </Paper>
    </>
  );
};

export default Layout;
