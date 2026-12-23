import { AppBar,Toolbar ,  Box, Typography , Button, Tooltip, IconButton, Badge } from '@mui/material'
import React from 'react'
import { Link } from 'react-router'
import { useAuthStore } from '../../store/useAuthStore'
import { useThemeStore } from '../../store/themeStore';
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";
import PersonIcon from '@mui/icons-material/Person';
import { useLanguageStore } from '../../store/languageStore';
import { useTranslation } from 'react-i18next';
import useCart from '../../hooks/useCart';

export default function Navbar() {
  const token = useAuthStore((state) => state.token);
  const logout= useAuthStore((state) => state.logout );
  const toggleMode = useThemeStore((state) => state.toggleMode);
  const mode =useThemeStore((state)=> state.mode);
  const toggleLanguage = useLanguageStore((state)=> state.toggleLanguage);
  const {data: cart} = useCart();
  const cartCount = cart?.items?.length ?? 0;
  const {t} = useTranslation();
  return (
    <AppBar position= 'static'>
      <Toolbar>
        <Typography variant = 'h6' component = {Link} to= '/' sx = {{textDecoration: 'none' , color: 'inherit'}}>
             MaterialStore
        </Typography>
        <Tooltip title = 'My Profile'>
          <IconButton color = 'inherit' component = {Link} to= '/profile' nativeButton={false}>
          <PersonIcon/>
        </IconButton>
        </Tooltip>
        
        <Tooltip title = {mode == 'light'? 'Dark Mode' : 'Light Mode'}>
          <IconButton color = 'inherit' onClick={toggleMode}>
            {mode == 'light' ? <DarkModeIcon/> : <LightModeIcon/>}
          </IconButton>
        </Tooltip>
        <Button onClick={toggleLanguage} sx={{color : 'white'}}>
          {t('nav.switchLanguage')}
        </Button>
        <Box sx = {{flexGrow: 1}}>
          <Button color= 'inherit' component = {Link}>{t('nav.home')}</Button>
          <Button color = 'inherit' component = {Link} to = '/cart'><Badge badgeContent={cartCount} color='secondary'>{t('nav.carts')}</Badge></Button>
          <Button color='inherit' component={Link} to='/categories' nativeButton={false}>{t('nav.categories')}</Button>
          <Button color='inherit' component={Link} to='/products' nativeButton={false}>{t('nav.products')}</Button>
          { token ? <>
            <Button color = 'inherit' onClick = {logout}>{t('nav.logout')}</Button>
            </> : <>
            <Button color = 'inherit' component = {Link} to = '/login' >{t('nav.login')}</Button>
            <Button color = 'inherit' component = {Link} to = '/register' >{t('nav.register')}</Button>
          </>
          
          }

        </Box>
      </Toolbar>
    </AppBar>
  )
}
