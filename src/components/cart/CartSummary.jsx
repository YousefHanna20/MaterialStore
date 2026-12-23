import { Box, Button, Divider, Paper, Typography } from '@mui/material'
import React from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router';

export default function CartSummary({subTotal, totalDiscount,total}) {
  const {t} =useTranslation();
  return (
    <Paper sx = {{p:3 , position: 'sticky', top: 16}}>
        <Typography variant = 'h4' sx={{mb:2}}>
            {t('cart.summary')}
        </Typography>
        <Divider sx={{ mb: 2 }}/>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
          <Typography color='text.secondary'>{t('cart.subtotal')}</Typography>
          <Typography>${subTotal}</Typography>
        </Box>
        {totalDiscount > 0 && (
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
          <Typography color='text.secondary'>{t('cart.discount')}</Typography>
          <Typography color='error'>-${totalDiscount}</Typography>
        </Box>
        )}
        <Divider sx={{ my: 2 }} />
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
          <Typography variant='h6'>{t('cart.total')}</Typography>
          <Typography variant='h6' color='primary'>${total}</Typography>
        </Box>
        
        <Button variant='contained' size='large' fullWidth component = {Link} to='/checkout'>
          {t('cart.proceed')}
        </Button>
    </Paper>

  )
}
