import { Box, Button, Divider, Paper, Typography } from '@mui/material'
import React from 'react'
import { useTranslation } from 'react-i18next'

export default function CartSummary({total}) {
  const {t} =useTranslation();
  return (
    <Paper sx = {{p:3}}>
        <Typography variant = 'h4' sx={{p:2}}>
            {t('cart.summary')}
        </Typography>
        <Divider/>
        <Box>
            <Typography>Total price: ${total}</Typography>
        </Box>
        <Button variant='contained' fullWidth>{t('cart.checkout')}</Button>
    </Paper>

  )
}
