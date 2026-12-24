import { FormControl, FormControlLabel, FormLabel, Radio, RadioGroup, Typography } from '@mui/material'
import React from 'react'
import { useTranslation } from 'react-i18next'

export default function PaymentMethod({ value, onChange }) {
  const { t } = useTranslation();

  return (
    <FormControl component='fieldset' sx={{ mb: 2 }}>
      <FormLabel component='legend'>{t('checkout.method')}</FormLabel>
      <RadioGroup value={value} onChange={(e) => onChange(e.target.value)}>
        <FormControlLabel value='Visa' control={<Radio />} label={t('checkout.visa')} />
        <FormControlLabel value='Cash' control={<Radio />} label={t('checkout.cash')} />
      </RadioGroup>
      {value === 'Visa' && (
        <Typography variant='caption' color='text.secondary'>{t('checkout.visaNote')}</Typography>
      )}
    </FormControl>
  )
}