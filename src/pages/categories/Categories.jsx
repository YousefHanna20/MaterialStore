import React from 'react'
import { useTranslation } from 'react-i18next'
import useCategories from '../../hooks/useCategories';
import { Alert, Box, Card, CardActionArea, CardContent, CardMedia, CircularProgress, Typography } from '@mui/material';
import { Link } from 'react-router';

export default function Categories() {
  const {t} = useTranslation();
  const {data, isPending, isError} = useCategories();

  if(isPending){return <CircularProgress/>}
  if(isError){return <Alert severity='error'>{t('home.loadCategoriesError')}</Alert>}
  return (
    <Box sx={{p:3}}>
        <Typography variant='h4' component='h1' sx={{ mb: 3 }}>
          {t('home.categories')}
        </Typography>
        <Box sx={{display:'grid', gap:2, gridTemplateColumns: { xs: 'repeat(2,1fr)', sm: 'repeat(3,1fr)', md: 'repeat(4,1fr)' } }}>
            {data.map((category)=>(
                <Card key={category.id}  component={Link} to={`/products?category=${category.id}`} nativeButton={false}>
                  <CardActionArea>
                    <CardMedia component = 'img'  image= {category.image}  alt={category.name || ''} sx={{height:400, objectFit:'cover'}} />
                    <CardContent>
                    <Typography variant='h6' noWrap sx={{textAlign: 'center'}}>
                            {category.name || `#${category.id}`}
                        </Typography>
                    </CardContent>
                  </CardActionArea>
                </Card>
            ))}   
        </Box>
    </Box>
  )
}
