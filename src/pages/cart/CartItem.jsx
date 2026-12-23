import { Box,  IconButton, Paper, Typography, Chip } from '@mui/material'
import React from 'react'
import useUpdateCartItem from '../../hooks/useUpdateCartItem'
import RemoveIcon from '@mui/icons-material/Remove';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import useRemoveItemCart from '../../hooks/useRemoveItemCart';
import { toast } from 'react-toastify';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';


export default function CartItem({item}) {
  const {t} =useTranslation();
  const {mutate: updateCartItem, isPending} = useUpdateCartItem();
  const {mutate:removeCartItem, isPending:isRemovePending}= useRemoveItemCart();
  const hasDiscount = item.discount > 0;
  const unitPrice = item.finalPrice ?? item.price; 
  const handleIncrease= ()=>{
    updateCartItem({productId: item.productId, count: item.count+1})
  }
  const handleDecrease= ()=>{
    updateCartItem({productId:item.productId, count:item.count-1})
  }

  const handleRemove= ()=>{
    removeCartItem(item.productId, {
      onSuccess: ()=>{
        toast.success(t('cart.removed'));
      },
      onError: ()=>{
        toast.error(t('cart.removeError'));
      }
    }
    )
  }


  return (
    <>
    <Paper sx={{p:2 , mb:3, display: 'flex' , justifyContent:'space-between' , alignItems: 'center' , flexWrap: 'wrap'}}>
        <Box component = {Link} to ={`/products/${item.productId}`} sx={{ display: 'flex' }}>
          <Box
           component='img'
           src={item.productImage}
           alt={item.productName}
           sx={{ width: 80, height: 80, objectFit: 'contain', borderRadius: 1 }}
          />

        </Box>
        <Box sx={{ flexGrow: 1, minWidth: 160 }}>
            <Typography component={Link} to={`/products/${item.productId}`} sx={{ color: 'inherit', textDecoration: 'none', fontWeight: 'medium' }}>
              {item.productName}
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1, flexWrap: 'wrap' }}>
              <Typography color='primary'>${unitPrice}</Typography>
              {hasDiscount &&(
                <>
                 <Typography variant='body2' color='text.secondary' sx={{ textDecoration: 'line-through'}}>${item.price}</Typography>
                 <Chip label={`-${item.discount}%`} color='error' size='small' />
                </>
              )}
              <Typography variant='body2' color='text.secondary'>{t('cart.each')}</Typography>
            </Box>
            
        </Box>

        <Box aria-label={t('cart.quantity')} sx={{display: 'flex', alignItems: "center" , border: 1 , borderColor: 'divider' , borderRadius:1, p:1}}>
          <IconButton onClick={handleDecrease} disabled = {isPending|| item.count == 1} aria-label='+'>
            <RemoveIcon fontSize = 'small'/>
          </IconButton>
          <Typography sx={{ minWidth: 28, textAlign: 'center' }}>Quantity: {item.count}</Typography>
          <IconButton onClick={handleIncrease} disabled = {isPending} aria-label='+'>
            <AddIcon fontSize = 'small'/>
          </IconButton>
        </Box>
        
        <Typography sx={{ fontWeight: 'bold', minWidth: 90, textAlign: 'end' }}>${item.totalPrice}</Typography>
        <IconButton onClick={handleRemove} disabled = {isRemovePending} aria-label={t('cart.removed')}>
            <DeleteIcon fontSize = 'small'/>
        </IconButton>
    </Paper>
    </>
  )
}
