import React from "react";
import { createBrowserRouter, RouterProvider} from "react-router-dom";
import { createTheme, ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';

import Home from "./pages/Home";

const theme = createTheme({
  palette: {
    background: {
      default: '#F1F5FA', 
    },
  },
});

const routes = createBrowserRouter([
  {
   path: "/",
   element: <Home/>,
  },])

function App() {
    return (
      <ThemeProvider theme={theme}>
      <CssBaseline />
    <RouterProvider router={routes} />
    </ThemeProvider>
    );
}

export default App;
