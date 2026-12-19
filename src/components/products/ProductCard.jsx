import { Box, Card, CardActionArea, CardContent, CardMedia, Chip, Rating, Typography } from '@mui/material'
import React from 'react'
import {Link} from 'react-router';

export default function ProductCard({product}) {
  const hasDiscount = product.discount > 0 ;
  return (
    <>
    <Card>
      {hasDiscount && (
        <Chip label = {`-${product.discount}%`} color = 'primary' size = 'medium'
          sx ={{position: 'relative' , insetInlineStart: 8 , zIndex: 1}}/>
         
      )}
        <CardActionArea  component = {Link} to={`/products/${product.id}`} >
            <CardMedia component = {'img'} image = {product.image} alt = {product.name}  sx ={{height: 200, objectFit: 'contain', p: 1}}/>
            <CardContent>
                <Typography noWrap title={product.name}>{product.name}</Typography>
                <Box  sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                  <Rating value={product.rate} readOnly size='small' precision={0.5} />
                  {product.reviewsCount != null && (
                    <Typography variant='caption' color='text.secondary'>({product.reviewsCount})</Typography>
                  )}
                </Box>
                <Box>
                  <Typography color='primary' sx={{ fontWeight: 'bold' }}>${product.finalPrice}</Typography>
                  {hasDiscount && (
                    <Typography variant='body2' sx={{ textDecoration: 'line-through' }}>${product.price}</Typography>
                  )}
                </Box>
            </CardContent>
        </CardActionArea>
    </Card>
    </>
    
  )
}
