import { createTheme } from '@mui/material/styles';

// Define the custom color palette
const waldenPond = '#759ab7';
const burntSienna = '#ce6e55';
const squidInk = '#04132a';

// Create a theme instance.
const theme = createTheme({
  palette: {
    primary: {
      main: waldenPond,
    },
    secondary: {
      main: burntSienna,
    },
    text: {
      primary: squidInk,
    },
  },
});

export default theme;