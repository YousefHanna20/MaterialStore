import React, { useEffect } from 'react'
import {RouterProvider} from 'react-router'
import router from './routers'
import {QueryClient , QueryClientProvider} from '@tanstack/react-query'
import {ReactQueryDevtools} from '@tanstack/react-query-devtools'
import { ToastContainer } from 'react-toastify';
import { ThemeProvider, CssBaseline } from "@mui/material";
import theme, { getTheme } from './theme'
import { useThemeStore } from './store/themeStore'
import { useLanguageStore } from './store/languageStore'
import i18n from "./i18n";
import { CacheProvider } from '@emotion/react'
import createCache from '@emotion/cache'
import { prefixer } from 'stylis'
import rtlPlugin from 'stylis-plugin-rtl'

const queryClient = new QueryClient();
const cacheRtl = createCache({ key: 'muirtl', stylisPlugins: [prefixer, rtlPlugin] });
const cacheLtr = createCache({ key: 'muiltr' });

export default function App() {
   const mode = useThemeStore((state) => state.mode);
   const language = useLanguageStore((state)=>state.language);
   const direction = language == 'ar'? 'rtl':'ltr'
   const theme = getTheme(mode, direction);
   useEffect(()=>{
    i18n.changeLanguage(language);
    document.documentElement.dir = language == 'ar'? 'rtl':'ltr';
    document.documentElement.lang = language
   }, [language , direction])


  return (
    <CacheProvider value={direction === 'rtl' ? cacheRtl : cacheLtr}>
      <ThemeProvider theme = {theme}>
      <QueryClientProvider client = {queryClient}>
       <CssBaseline/>
      <RouterProvider router = {router}/>
      <ToastContainer/>
      <ReactQueryDevtools initialIsOpen = {false}/>
    </QueryClientProvider>
    </ThemeProvider>
    </CacheProvider>
    
    
    
  )
}
