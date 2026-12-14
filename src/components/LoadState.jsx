import { Alert, Button, Grid, Skeleton, Stack } from '@mui/material';

// Показываем заглушки при загрузке или сообщение об ошибке с кнопкой повтора.
// Страница передаёт loading, error и retry через props.
export default function LoadState({ loading, error, retry }) {
  if (loading)
    return (
      <Grid container spacing={2}>
        {[1, 2, 3].map((n) => (
          <Grid size={{ xs: 12, sm: 6, md: 4 }} key={n}>
            <Skeleton variant="rounded" height={335} />
          </Grid>
        ))}
      </Grid>
    );
  if (error)
    return (
      <Stack gap={2} alignItems="start">
        <Alert severity="error">{error}</Alert>
        <Button variant="outlined" onClick={retry}>
          Попробовать снова
        </Button>
      </Stack>
    );
  return null;
}
