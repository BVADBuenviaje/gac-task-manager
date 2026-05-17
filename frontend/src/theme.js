import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: {
      main: '#f9a825',
      contrastText: '#fff',
    },
    secondary: {
      main: '#1d2127',
    },
    background: {
      default: '#f4f4f4',
    },
  },
  typography: {
    fontFamily: "'Inter', sans-serif",
    h5: {
      fontWeight: 800,
      textTransform: 'uppercase',
      color: '#0ca8bd',
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: '8px',
          padding: '10px 24px',
          fontWeight: 'bold',
          textTransform: 'none',
        },
      },
    },
  },
});

export default theme;