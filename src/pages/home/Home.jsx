import React, { useState } from 'react'
import Typography from '@mui/material/Typography'
import Categories from '../../components/categories/Categories'
import Products from '../../components/products/Products'
import { Alert, Box ,  CircularProgress, Button } from '@mui/material'
import { useAuthStore } from '../../store/useAuthStore'
import { useTranslation } from 'react-i18next'
import useHome from '../../hooks/useHome'
import CategoriesRow from '../../components/home/CategoriesRow'
import ProductSection from '../../components/home/ProductSection'
import BannerSlider from '../../components/home/BannerSlider'
import { Link } from 'react-router'

export default function Home() {
  const {t} =useTranslation();
  const {data, isPending, isError} = useHome();
  const token = useAuthStore((state) => state.token);
  const FEATURED_SECTIONS = 3;
  if(isPending) return <CircularProgress/>
  if(isError) return <Alert severity = 'error'>{t('home.loadProductError')}</Alert>
  const featuredSections = data.categorySections?.slice(0, FEATURED_SECTIONS) ?? [];

  return (
    <Box>
      <BannerSlider banners={data.banners} />
      <CategoriesRow categories={data.categories} />
      <ProductSection title={t('home.deals')} products={data.deals} />
      <ProductSection title={t('home.newArrivals')} products={data.newArrivals} />
      <ProductSection title={t('home.bestSellers')} products={data.bestSellers} />
      <ProductSection title={t('home.topRated')} products={data.topRated} />
      {featuredSections.map((section) => (
        <ProductSection
          key={section.categoryId}
          title={section.categoryName}
          products={section.products}
          viewAllTo={`/products?category=${section.categoryId}`}
        />
      ))}
      <Box sx={{ textAlign: 'center', mb: 6 }}>
        <Button variant='outlined' size='large' component={Link} to='/categories' nativeButton={false}>
          {t('home.browseAllCategories')}
        </Button>
      </Box>
    </Box>
  )
}
