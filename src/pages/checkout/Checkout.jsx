import React, { useState } from 'react'
import useCart from '../../hooks/useCart'
import { Alert, Box, Button, CircularProgress, FormControl, FormControlLabel, FormLabel, Paper, Radio, RadioGroup, Typography } from '@mui/material';
import useCheckout from '../../hooks/useCheckout';
import { toast } from 'react-toastify';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';

export default function Checkout() {
  const {data, isPending, isError, error} = useCart();
  const [paymentMethod, setPaymentMethod] = useState('Visa');
  const {mutate:checkout, isPending:isPlacingOrder} = useCheckout();
  console.log(paymentMethod);
   const {t} = useTranslation();

  const handlePlaceOrder=()=>{
    checkout(paymentMethod,{
        onSuccess:(data)=>{
            if(paymentMethod == 'Visa'){
                window.location.href = data.url;
                return;
            }
            toast.success('Order Placed Successfully');
        },
        onError:(error)=>{
            toast.error('Failed to Place Order');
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
        <Typography variant="h5" sx={{ mb: 2 }}>Your Cart is Empty</Typography>
        <Button variant="contained" component={Link} to="/products" nativeButton={false}>
          Shop Now
        </Button>
      </Box>
    );
  }

  return (
    <Box sx={{py:4}}>
        <Typography variant = 'h4' sx={{mb:3 , p:2}}>{t('checkout.checkout')}</Typography>
        <Box sx ={{display: 'grid' , gridTemplateColumns: {xs: '1fr' , md:'2fr 1fr'} , gap: 4}}>
            <Paper sx={{p:3}}>
                {data?.items.map((item)=>(
                    <Box>
                        <Typography>{item.productName} * {item.count}</Typography>
                        <Typography sx={{fontWeight: 'bold'}}>${item.totalPrice}</Typography>
                    </Box>
                ))}
            </Paper>
            <Box>
                <Paper sx={{p:3}}>
                    <Typography variant = 'h5'>
                        <FormControl component='fieldset'>
                            <FormLabel component='legend'>
                                {t('checkout.method')}
                            </FormLabel>
                            <RadioGroup value={paymentMethod} onChange={(e)=> setPaymentMethod(e.target.value)}>
                                <FormControlLabel value= 'Cash' control={<Radio/>} label = 'Cash on Deliver'/>
                                <FormControlLabel value = 'Visa' control = {<Radio/>} label = 'Visa'/>
                            </RadioGroup>
                        </FormControl>
                    </Typography>
                    <Button fullWidth variant='contained' onClick={handlePlaceOrder}>
                        {t('checkout.placeOrder')}
                    </Button>
                </Paper>
            </Box>
        </Box>
    </Box>
  )
}
