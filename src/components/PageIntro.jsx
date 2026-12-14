import { Box, Typography } from '@mui/material';

// Общий блок заголовка страницы. Подпись, заголовок и описание приходят через props.
export default function PageIntro({ eyebrow, title, description }) {
  return (
    <Box sx={{ mb: 4 }}>
      {eyebrow && (
        <Typography
          variant="overline"
          color="primary.main"
          fontWeight={800}
          letterSpacing={2}
        >
          {eyebrow}
        </Typography>
      )}
      <Typography
        variant="h3"
        component="h1"
        sx={{ fontSize: { xs: 30, sm: 43 }, my: 1 }}
      >
        {title}
      </Typography>
      {description && (
        <Typography color="text.secondary" sx={{ maxWidth: 760 }}>
          {description}
        </Typography>
      )}
    </Box>
  );
}
