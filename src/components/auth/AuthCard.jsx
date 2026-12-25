import { Box, Paper, Typography } from '@mui/material'
import React from 'react'
import { Link } from 'react-router'
import StorefrontIcon from '@mui/icons-material/Storefront'

export default function AuthCard({ title, subtitle, children, footer }) {
  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', p: 2, bgcolor: 'background.default' }}>
      <Paper elevation={3} sx={{ width: '100%', maxWidth: 440, p: { xs: 3, sm: 4 }, borderRadius: 3 }}>
        <Box
          component={Link}
          to='/'
          sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1, mb: 3, textDecoration: 'none', color: 'primary.main' }}
        >
          <StorefrontIcon />
          <Typography variant='h6' sx={{ fontWeight: 'bold' }}>MaterialStore</Typography>
        </Box>

        <Typography variant='h5' component='h1' sx={{ textAlign: 'center', fontWeight: 'bold' }}>{title}</Typography>
        {subtitle && (
          <Typography color='text.secondary' sx={{ textAlign: 'center', mt: 1, mb: 2 }}>{subtitle}</Typography>
        )}

        {children}

        {footer && <Box sx={{ mt: 3, textAlign: 'center' }}>{footer}</Box>}
      </Paper>
    </Box>
  )
}