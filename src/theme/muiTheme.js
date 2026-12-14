import { createTheme } from '@mui/material/styles';

// Общая тема Material UI задаёт цвета, типографику и оформление кнопок.
export const muiTheme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: '#101344' },
    secondary: {
      main: '#f0af36',
      light: '#ffd584',
      dark: '#df9821',
      contrastText: '#101344'
    },
    background: { default: '#fbf8f0', paper: '#fffdf8' },
    text: { primary: '#101344', secondary: '#575a6b' },
    divider: '#e8d8ba'
  },
  shape: { borderRadius: 14 },
  typography: {
    fontFamily: 'Inter, system-ui, -apple-system, Arial, sans-serif',
    h1: { fontWeight: 800 },
    h2: { fontWeight: 800 },
    h4: { fontWeight: 800 },
    button: { textTransform: 'none', fontWeight: 700 }
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          variants: [
            {
              props: { variant: 'contained', color: 'primary' },
              style: ({ theme }) => ({
                backgroundColor: theme.palette.secondary.main,
                color: theme.palette.secondary.contrastText,
                '&:hover': { backgroundColor: theme.palette.secondary.dark }
              })
            }
          ]
        }
      }
    }
  }
});
