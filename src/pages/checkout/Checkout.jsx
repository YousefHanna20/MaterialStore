import React, { useState } from 'react'
import useCart from '../../hooks/useCart'
import { Alert, Box, Button, CircularProgress, Typography } from '@mui/material';
import useCheckout from '../../hooks/useCheckout';
import { toast } from 'react-toastify';
import { useTranslation } from 'react-i18next';
import { Link, useNavigate } from 'react-router';
import CheckoutItems from '../../components/checkout/CheckoutItems';
import CheckoutSummary from '../../components/checkout/CheckoutSummary';

export default function Checkout() {
  const {data, isPending, isError} = useCart();
  const [paymentMethod, setPaymentMethod] = useState('Visa');
  const {mutate:checkout, isPending:isPlacingOrder} = useCheckout();
  const {t} = useTranslation();
  const navigate = useNavigate();

  const handlePlaceOrder = () => {
    checkout(paymentMethod, {
      onSuccess: (result) => {
        if (paymentMethod === 'Visa') {
          if (result?.url) {
            window.location.href = result.url;
          } else {
            toast.error(t('checkout.orderError'));
          }
          return;
        }
        toast.success(t('checkout.orderSuccess'));
        navigate('/profile/orders');
      },
      onError: (error) => {
        console.log('checkout error:', error.response?.status, error.response?.data, error);
        toast.error(error.response?.data?.message || t('checkout.orderError'));
      }
    });
  }

  if(isPending){
    return <CircularProgress/>
  }
  if(isError){
    return <Alert severity='error'>{t('checkout.loadItemError')}</Alert>
  }
  if (data.items.length === 0) {
    return (
      <Box sx={{ textAlign: "center", py: 10 }}>
        <Typography variant="h5" sx={{ mb: 2 }}>{t('checkout.empty')}</Typography>
        <Button variant="contained" component={Link} to="/products" nativeButton={false}>
          {t('checkout.shopNow')}
        </Button>
      </Box>
    );
  }

  return (
    <Box sx={{py:4}}>
        <Typography variant = 'h4' sx={{mb:3 , p:2}}>{t('checkout.checkout')}</Typography>
        <Box sx ={{display: 'grid' , gridTemplateColumns: {xs: '1fr' , md:'2fr 1fr'} , gap: 4, alignItems: 'start'}}>
            <CheckoutItems items={data.items}/>
            <CheckoutSummary
              paymentMethod={paymentMethod}
              onPaymentChange={setPaymentMethod}
              subTotal={data.subTotal}
              totalDiscount={data.totalDiscount}
              total={data.cartTotal}
              onPlaceOrder={handlePlaceOrder}
              isPlacing={isPlacingOrder} 
            />
        </Box>
    </Box>
  )
}
