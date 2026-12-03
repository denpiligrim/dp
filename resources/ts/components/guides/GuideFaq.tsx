import { Accordion, AccordionDetails, AccordionSummary, Box, Typography } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { GuideFaqItem } from './types';
import type { ReactNode } from 'react';

export function GuideFaq({ items, children, id = 'faq', title = 'Частые вопросы', eyebrow = 'ЕСЛИ ОСТАЛИСЬ ВОПРОСЫ' }: {
  children?: ReactNode;
  items: GuideFaqItem[];
  id?: string;
  title?: string;
  eyebrow?: string;
}) {
  return (
    <Box component="section" className="guide-faq" id={id}>
      <span className="guide-small-label">{eyebrow}</span>
      <Typography component="h2" variant="h5">{title}</Typography>
      {children}
      {items.map(({ question, answer }) => (
        <Accordion key={question} disableGutters elevation={0}>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}><Typography component="h3">{question}</Typography></AccordionSummary>
          <AccordionDetails><Typography component="div">{answer}</Typography></AccordionDetails>
        </Accordion>
      ))}
    </Box>
  );
}
