import { Box, Divider, Paper, Typography } from '@mui/material'
import React from 'react'
import { useTranslation } from 'react-i18next'

export default function CheckoutItems({ items }) {
  const { t } = useTranslation();

  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant='h6' component='h2' sx={{ mb: 2 }}>{t('checkout.items')}</Typography>

      {items.map((item, index) => (
        <React.Fragment key={item.productId}>
          {index > 0 && <Divider sx={{ my: 2 }} />}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Box
              component='img'
              src={item.productImage}
              alt={item.productName}
              sx={{ width: 64, height: 64, objectFit: 'contain' }}
            />
            <Box sx={{ flexGrow: 1 }}>
              <Typography>{item.productName}</Typography>
              <Typography variant='body2' color='text.secondary'>
                ${item.finalPrice ?? item.price} × {item.count}
              </Typography>
            </Box>
            <Typography sx={{ fontWeight: 'bold' }}>${item.totalPrice}</Typography>
          </Box>
        </React.Fragment>
      ))}
    </Paper>
  )
}