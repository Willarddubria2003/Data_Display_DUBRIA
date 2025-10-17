import React from "react";
import { ThemeProvider, Container, Typography, Divider } from "@mui/material";
import theme from "./theme";
import CardDemo from "./components/Card";
import ListDemo from "./components/List";
import AvatarBadge from "./components/AvatarBadge";
import TableDemo from "./components/Table";
import AccordionDemo from "./components/Accordion";

export default function App() {

  return (
    <ThemeProvider theme={theme}>
      <Container sx={{ py: 4 }}>
        <Typography variant="h4" gutterBottom>
          Week 4: Data Display Components
        </Typography>

        <Divider sx={{ my: 2 }} />
        <CardDemo />

        <Divider sx={{ my: 2 }} />
        <ListDemo />

        <Divider sx={{ my: 2 }} />
        <AvatarBadge />

        <Divider sx={{ my: 2 }} />
        <TableDemo />

        <Divider sx={{ my: 2 }} />
        <AccordionDemo />
      </Container>
    </ThemeProvider>
  );
}
