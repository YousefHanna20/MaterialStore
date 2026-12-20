import React from 'react'
import { useTranslation } from 'react-i18next'
import { useSearchParams } from 'react-router';
import { UseProducts } from '../../hooks/UseProducts';
import useCategories from '../../hooks/useCategories';
import { Alert, Box, CircularProgress, FormControl, InputLabel, MenuItem, Pagination, Select, Typography } from '@mui/material';
import ProductCard from '../../components/products/ProductCard';
import ProductsPagination from './ProductsPagination';

export default function ProductsPage() {
  const {t} = useTranslation();
  const [searchParams, setSearchParams] = useSearchParams();
  const LIMIT = 12;

  const page = Number(searchParams.get('page'))|| 1;
  const sortBy = searchParams.get('sortBy') || 'price';
  const ascending = searchParams.get('ascending') === 'true';
  const categoryId = searchParams.get('category') || '';

  const {data, isPending, isError} = UseProducts({
     page,
     limit: LIMIT,
     sortBy,
     ascending,
     categoryId: categoryId || undefined
  })
  const {data: categories} = useCategories();
  const updateParams = (changes) => {
    const next = Object.fromEntries(searchParams);
    Object.assign(next, changes);
    Object.keys(next).forEach((key) => { if (next[key] === '' || next[key] == null) delete next[key]; });
    setSearchParams(next);
  }
  if(isPending){return <CircularProgress/>}
  if(isError){return <Alert severity='error'>{t('home.loadProductError')}</Alert>}

  const products = data.data;
  const totalPages = Math.ceil(data.totalCount/LIMIT);
  return (
    <Box sx = {{p:3}}>
        <Typography variant='h4' component='h1' sx={{ mb: 3 }}>{t('home.products')}</Typography>
        <Box sx={{ display: 'flex', gap: 2, mb: 3, flexWrap: 'wrap' }}>
           <FormControl sx={{ minWidth: 200 }}>
             <InputLabel>{t('products.category')}</InputLabel>
             <Select
               value = {categoryId}
               label = {t('products.category')}
               onChange={(e) => updateParams({category: e.target.value, page: 1})}
             >
                <MenuItem value = ''>{t('products.all')}</MenuItem>
                {categories.map((c) => (
                    <MenuItem key={c.id} value={String(c.id)}>{c.name || `#${c.id}`}</MenuItem>
                ))}
             </Select>
           </FormControl>
           <FormControl sx={{ minWidth: 200 }}>
            <InputLabel>{t('products.sort')}</InputLabel>
            <Select
                value={`${sortBy}-${ascending}`}
                label={t('products.sort')}
                onChange={(e) => {
                const [field, asc] = e.target.value.split('-');
                updateParams({ sortBy: field, ascending: asc, page: 1 });
                }}
            >
              <MenuItem value='price-true'>{t('products.priceLow')}</MenuItem>
              <MenuItem value='price-false'>{t('products.priceHigh')}</MenuItem>
              <MenuItem value='rate-false'>{t('products.topRated')}</MenuItem>
              <MenuItem value='name-true'>{t('products.nameAsc')}</MenuItem>
              <MenuItem value='name-false'>{t('products.nameDesc')}</MenuItem>
            </Select>
           </FormControl>
        </Box>
        <Typography variant='body2' color='text.secondary' sx={{ mb: 2 }}>
           {data.totalCount} {t('home.products')}
        </Typography>
        <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: 'repeat(2,1fr)', md: 'repeat(4,1fr)' } }}>
            {products.map((product) => <ProductCard key={product.id} product = {product}/>)}
        </Box>
        {totalPages > 1 && (
            <ProductsPagination totalPages = {totalPages} page = {page} totalCount={data.totalCount} limit={LIMIT}
              onChange={(e, value) => { updateParams({ page: value }); window.scrollTo({ top: 0 }); }}
              sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}
            />
        )}

    </Box>
  )
}
