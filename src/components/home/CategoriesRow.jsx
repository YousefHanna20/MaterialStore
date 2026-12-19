import { Box, Card, CardActionArea, CardContent, CardMedia, Typography, Button } from '@mui/material'
import React from 'react'
import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'

export default function CategoriesRow({ categories }) {
  const { t } = useTranslation();
  if (!categories || categories.length === 0) return null;

  return (
    <Box sx={{ mb: 6 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
        <Typography variant='h5' component='h2' sx={{ mb: 2 }}>{t('home.shopByCategory')}</Typography>
         <Button component={Link} to='/categories' nativeButton={false}>{t('products.viewAll')}</Button>
      </Box>
      
      <Box sx={{ display: 'flex', gap: 2, overflowX: 'auto', pb: 1 }}>
        {categories.map((category) => (
          <Card key={category.id} sx={{ minWidth: 150 }}>
            <CardActionArea component={Link} to={`/products?category=${category.id}`} nativeButton={false}>
              <CardMedia component='img' image={category.image} alt={category.name} sx={{ height: 100, objectFit: 'cover' }} />
              <CardContent>
                <Typography noWrap>{category.name}</Typography>
                <Typography variant='caption' color='text.secondary'>
                  {category.productsCount} {t('home.products')}
                </Typography>
              </CardContent>
            </CardActionArea>
          </Card>
        ))}
      </Box>
    </Box>
  )
}