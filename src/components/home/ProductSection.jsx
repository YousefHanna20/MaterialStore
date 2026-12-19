import { Box, Button, Typography } from '@mui/material'
import React from 'react'
import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import ProductCard from '../products/ProductCard'

export default function ProductSection({ title, products, viewAllTo }) {
  const { t } = useTranslation();
  if (!products || products.length === 0) return null;

  return (
    <Box sx={{ mb: 6 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
        <Typography variant='h5' component='h2'>{title}</Typography>
        {viewAllTo && (
          <Button component={Link} to={viewAllTo} nativeButton={false}>
            {t('products.viewAll')}
          </Button>
        )}
      </Box>
      <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: 'repeat(2,1fr)', sm: 'repeat(2,1fr)', md: 'repeat(4,1fr)' } }}>
        {products.map((product) => <ProductCard key={product.id} product={product} />)}
      </Box>
    </Box>
  )
}