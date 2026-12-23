import React from 'react'
import { useAuthStore } from '../../store/useAuthStore'
import useCart from '../../hooks/useCart';
import { Alert, Box, Button, CircularProgress, Typography } from '@mui/material';
import { Link } from 'react-router';
import CartItem from './CartItem';
import CartSummary from '../../components/cart/CartSummary';
import DeleteSweepIcon from "@mui/icons-material/DeleteSweep";
import useClearCart from '../../hooks/useClearCart';
import { useTranslation } from 'react-i18next';

export default function Cart() {
  const token = useAuthStore((state)=> state.token);
  const {data,isPending, isError} =useCart();
  console.log(data);
  const {t} = useTranslation();
  const { mutate: clearCart, isPending: isClearing } = useClearCart();
  const handleClearCart = ()=> {
    clearCart({
      onSuccess:()=>{
        toast.success(t('cart.cleared'));
      },
      onError:()=>{
        toast.error(t('cart.clearError'));
      }
    })
  }
  if(isPending){
    return <CircularProgress/>
  }
  if(isError){
    return <Alert severity='error' >Failed to Load Cart Items</Alert>
  }
  if(data?.items.length == 0){
    return(
        <Box sx={{ textAlign: 'center', py: 10 }}>
            <Typography variant='h5' sx={{ mb: 2 }}>
                {t('cart.empty')}
            </Typography>
            <Button variant='contained' component = {Link} to = '/products'>{t('cart.shop')}</Button>
        </Box>
    )
  }

  return (
    <Box sx={{py:3}}>
      <Typography variant='h4' component='h1'  sx={{ mb: 3,  }}>{t('cart.title')}</Typography>
      <Box sx={{display: 'grid' , gridTemplateColumns: {xs: '1fr' , md: '2fr 1fr'} , gap: 4, alignItems: 'start'}}>
        <Box>
            {data?.items.map((item)=>(
                <CartItem key={item.productId} item = {item}/>
            ))}
            <Button variant='outlined' color = 'error' startIcon={<DeleteSweepIcon />} onClick ={handleClearCart} disabled = {isClearing} sx={{mb:3}}>
               {t('cart.clear')}
            </Button>
        </Box>
        <CartSummary subTotal = {data.subTotal} totalDiscount={data.totalDiscount} total = {data.cartTotal}/>
     </Box>
   </Box>
    
  )
}
