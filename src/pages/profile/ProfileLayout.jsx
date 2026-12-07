import { Box, List, ListItemButton, ListItemText, Paper } from '@mui/material'
import React from 'react'
import { useTranslation } from 'react-i18next'
import { Link, Outlet } from 'react-router'

export default function ProfileLayout() {
    const {t} = useTranslation();

  return (
    <Box sx={{display:'grid' , gridTemplateColumns: {xs: '1fr' , md: '250px 1fr'}, gap:3 , py: 3}}>
        <Paper>
            <List>
                <ListItemButton component= {Link} to = '/profile'>
                   <ListItemText primary = {t('profile.myProfile')}/>
                </ListItemButton>
                <ListItemButton component = {Link} to = '/profile/orders'>
                    <ListItemText primary = {t('profile.myOrders')} />
                </ListItemButton>
            </List>
        </Paper>
        <Paper>
            <Outlet/>
        </Paper>
    </Box>
  )
}
