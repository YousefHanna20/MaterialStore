import React from 'react'
import {RouterProvider} from 'react-router'
import router from './routers'
import {QueryClient , QueryClientProvider} from '@tanstack/react-query'
import {ReactQueryDevtools} from '@tanstack/react-query-devtools'
import { ToastContainer } from 'react-toastify';
import { ThemeProvider, CssBaseline } from "@mui/material";
import theme, { getTheme } from './theme'
import { useThemeStore } from './store/themeStore'

const queryClient = new QueryClient();

export default function App() {
   const mode = useThemeStore((state) => state.mode);
   const theme = getTheme(mode);


  return (
    <ThemeProvider theme = {theme}>
      <QueryClientProvider client = {queryClient}>
       <CssBaseline/>
      <RouterProvider router = {router}/>
      <ToastContainer/>
      <ReactQueryDevtools initialIsOpen = {false}/>
    </QueryClientProvider>
    </ThemeProvider>
    
    
  )
}
