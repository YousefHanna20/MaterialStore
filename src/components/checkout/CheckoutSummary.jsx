import { Box, Button, Divider, Paper, Typography } from '@mui/material'
import React from 'react'
import { useTranslation } from 'react-i18next'
import PaymentMethod from './PaymentMethod'

export default function CheckoutSummary({
  paymentMethod, onPaymentChange, subTotal, totalDiscount, total, onPlaceOrder, isPlacing
}) {
  const { t } = useTranslation();

  return (
    <Paper sx={{ p: 3, position: 'sticky', top: 16 }}>
      <PaymentMethod value={paymentMethod} onChange={onPaymentChange} />

      <Divider sx={{ mb: 2 }} />

      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
        <Typography color='text.secondary'>{t('checkout.subtotal')}</Typography>
        <Typography>${subTotal}</Typography>
      </Box>

      {totalDiscount > 0 && (
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
          <Typography color='text.secondary'>{t('checkout.discount')}</Typography>
          <Typography color='error'>-${totalDiscount}</Typography>
        </Box>
      )}

      <Divider sx={{ my: 2 }} />

      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
        <Typography variant='h6'>{t('checkout.total')}</Typography>
        <Typography variant='h6' color='primary'>${total}</Typography>
      </Box>

      <Button fullWidth size='large' variant='contained' onClick={onPlaceOrder} disabled={isPlacing}>
        {isPlacing ? t('checkout.placing') : t('checkout.placeOrder')}
      </Button>
    </Paper>
  )
}