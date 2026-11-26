import { AppBar,Toolbar ,  Box, Typography , Button, Tooltip, IconButton } from '@mui/material'
import React from 'react'
import { Link } from 'react-router'
import { useAuthStore } from '../../store/useAuthStore'
import { useThemeStore } from '../../store/themeStore';
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";

export default function Navbar() {
  const token = useAuthStore((state) => state.token);
  const logout= useAuthStore((state) => state.logout );
  const toggleMode = useThemeStore((state) => state.toggleMode);
  const mode =useThemeStore((state)=> state.mode);
  return (
    <AppBar position= 'static'>
      <Toolbar>
        <Typography variant = 'h6' component = {Link} to= '/' sx = {{textDecoration: 'none' , color: 'inherit'}}>
             MaterialStore
        </Typography>
        <Tooltip title = {mode == 'light'? 'Dark Mode' : 'Light Mode'}>
          <IconButton color = 'inherit' onClick={toggleMode}>
            {mode == 'light' ? <DarkModeIcon/> : <LightModeIcon/>}
          </IconButton>
        </Tooltip>
        <Box sx = {{flexGrow: 1}}>
          <Button color= 'inherit' component = {Link}>Home</Button>
          <Button color = 'inherit' component = {Link} to = '/cart'>Cart</Button>
          { token ? <>
            <Button color = 'inherit' onClick = {logout}>Logout</Button>
            </> : <>
            <Button color = 'inherit' component = {Link} to = '/login' >Login</Button>
            <Button color = 'inherit' component = {Link} to = '/register' >Register</Button>
          </>
          
          }

        </Box>
      </Toolbar>
    </AppBar>
  )
}
