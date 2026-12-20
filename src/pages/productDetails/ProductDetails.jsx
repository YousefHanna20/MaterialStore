import React, { useEffect, useState } from 'react'
import {useNavigate, useParams} from 'react-router'
import UseProduct from '../../hooks/UseProduct';
import { Alert, Box, Button, Card, CardMedia, Chip, CircularProgress, Divider, Rating, Typography } from '@mui/material';
import ReviewItem from '../../components/productDetails/ReviewItem';
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import useAddToCart from '../../hooks/useAddToCart';
import { useAuthStore } from '../../store/useAuthStore';
import { toast , Bounce } from 'react-toastify';
import ReviewForm from '../../components/productDetails/ReviewForm';
import useRelatedProducts from '../../hooks/useRelatedProducts';
import { useTranslation } from 'react-i18next';
import ProductSection from '../../components/home/ProductSection';

export default function ProductDetails() {
    const {t} =useTranslation();
    const {id} = useParams();
    const navigate = useNavigate();
    const token = useAuthStore((state) => state.token);
    const {data , isPending, isError} =UseProduct(id);
    const {mutate: addToCart , isPending: addToCartPending} = useAddToCart();
    const [selectedImage, setSelectedImage] = useState(null);
    const {data: related} = useRelatedProducts(data?.categoryId);
    useEffect(()=> {setSelectedImage(null)}, [id]);
    if(isPending) return <CircularProgress/>
    if(isError) return <Alert severity='error' >Failed to load product details</Alert>
    const inStock = data.quantity > 0;
    const hasDiscount = data.discount > 0;
    const finalPrice = data.finalPrice ?? data.image;
    const reviews = data.reviews ?? [];
    const images = [data.image, ...(data.subImages ?? [])];
    const mainImage = selectedImage ?? data.image;
    const relatedProducts = (related ?? []).filter((p) => p.id !== data.id).slice(0, 4); 
    const handleAddToCart = ()=>{
      if(!token){
        navigate('/login');
        return;
      }
      addToCart(data.id,{
        onSuccess: ()=>{
          toast.success(t('product-details.added'))
        },
        onError: (error)=>{
          toast.error(error.response?.data?.message || t('product-details.addError'));
        }
      })
    }
  return (
    <Box sx={{p:3}}>
     <Box sx ={{display: 'grid' , gridTemplateColumns: {xs: '1fr' , md: "1fr 1fr"}, gap: 4}}>
      <Box>
        <Card sx={{ position: 'relative' }}>
          {hasDiscount && (
            <Chip
              label = {`-${data.discount}%`}
              color='error'
              sx = {{position: 'relative' , top: 12, insetInlineStart: 12, zIndex: 1 }}
            />
          )}
            <CardMedia component = {'img'} image = {data.image} alt={data.name} sx = {{maxHeight: 600, objectFit: 'contain', p:2}}/>
        </Card>
        {images.length > 1 && (
            <Box sx={{ display: 'flex', gap: 1, mt: 2 }}>
              {images.map((src) => (
                <Box
                  key={src}
                  component='img'
                  src={src}
                  alt=''
                  onClick={() => setSelectedImage(src)}
                  sx={{
                    width: 200,
                    height: 200,
                    objectFit: 'cover',
                    borderRadius: 1,
                    cursor: 'pointer',
                    border: 2,
                    borderColor: src === mainImage ? 'primary.main' : 'divider',
                  }}
                />
              ))}
            </Box>
          )}
      </Box>
        
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, alignItems: 'flex-start' }}>
          <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
            {data.brandName && <Chip label={data.brandName} size='small' variant='outlined' />}
            {data.subCategoryName && <Chip label={data.subCategoryName} size='small' variant='outlined' />}
          </Box>
          <Typography variant='h2' component='h1'>{data.name}</Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Rating value={data.rate} readOnly precision={0.5} />
            <Typography variant='body2' color='text.secondary'>({reviews.length})</Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1.5 }}>
            <Typography variant='h4' color='primary' sx={{ fontWeight: 'bold' }}>${finalPrice}</Typography>
            {hasDiscount && (
              <Typography variant='h6' color='text.secondary' sx={{ textDecoration: 'line-through' }}>
                ${data.price}
              </Typography>
            )}
          </Box>
          <Chip label= {inStock ? t('product-details.inStock') : t('product-details.outStock')} color = {inStock ? "success": 'error'}></Chip>
          <Typography color='text.secondary' variant='h6'>{data.description}</Typography>
          <Button variant= 'contained'  disabled = {!inStock || addToCartPending} startIcon={<ShoppingCartIcon/>}
               onClick = {handleAddToCart} sx={{}}>
                {addToCartPending ? t('product-details.adding') : t('product-details.addToCart')}
          </Button>
        </Box>
      </Box>
      <Divider sx={{mt: 3, mb:3 }}/>
      <Typography variant='h5' component='h2' sx={{ mb: 2 }}>
        {t('product-details.reviews')} ({reviews.length})
      </Typography>
      {reviews.length === 0 ? (
        <Typography color='text.secondary'>{t('product-details.noReviews')}</Typography>
      ) : (
        reviews.map((review, index) => (
          <ReviewItem key={review.id ?? index} review={review} />
        ))
      )}
      {token? <ReviewForm productId={data.id}/>:<Typography sx={{ mt: 3 }}>{t('reviewForm.loginToReview')}</Typography>}
      <Divider sx={{ my: 4 }} />

      <ProductSection
        title={t('product-details.related')}
        products = {relatedProducts}
        viewAllTo={`/products?category=${data.categoryId}`}  
      />
      
    </Box>
    
  )
}
