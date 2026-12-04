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
  const {t} = useTranslation();
  const { mutate: clearCart, isPending: isClearing } = useClearCart();
  const handleClearCart = ()=> {
    clearCart({
      onSuccess:()=>{
        toast.success("Cart cleared");
      },
      onError:()=>{
        toast.error('Failed to clear the cart');
      }
    })
  }
  if(isPending){
    <CircularProgress/>
  }
  if(isError){
    return <Alert severity='error' >Failed to Load Cart Items</Alert>
  }
  if(data?.items.length == 0){
    return(
        <Box>
            <Typography>
                {t('cart.empty')}
                <Button component = {Link} to = '/'>{t('cart.shop')}</Button>
            </Typography>
        </Box>
    )
  }

  return (
    <Box sx={{display: 'grid' , gridTemplateColumns: {xs: '1fr' , md: '2fr 1fr'} , gap: 4}}>
        <Box>
            {data?.items.map((item)=>(
                <CartItem item = {item}/>
            ))}
            <Button variant='outlined' color = 'error' startIcon={<DeleteSweepIcon />} onClick ={handleClearCart} disabled = {isClearing}>
               {t('cart.clear')}
            </Button>
        </Box>
        <Box>
            <CartSummary total = {data?.cartTotal}/>
        </Box>
        <Button variant = 'contained' component= {Link} to= '/checkout'>
           {t('cart.proceed')}
        </Button>
    </Box>
  )
}
