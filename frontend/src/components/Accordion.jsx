import React from "react";
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

export default function AccordionDemo() {
  return (
    <>
      <Accordion>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
          <Typography>Question 1: What is Material UI?</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography>
            Material UI is a React component library implementing Google’s
            Material Design.
          </Typography>
        </AccordionDetails>
      </Accordion>

      <Accordion>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
          <Typography>Question 2: Why use Accordions?</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography>
            Accordions allow us to organize content into expandable sections,
            reducing clutter.
          </Typography>
        </AccordionDetails>
      </Accordion>
    </>
  );
}
