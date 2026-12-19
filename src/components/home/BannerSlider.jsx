import { Box, Button, IconButton, Typography, useTheme } from '@mui/material'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router'
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft'
import ChevronRightIcon from '@mui/icons-material/ChevronRight'
import { useTranslation } from 'react-i18next'

export default function BannerSlider({ banners }) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const theme = useTheme();
  const isRtl = theme.direction === 'rtl';
  const [index, setIndex] = useState(0);
  const count = banners?.length || 0;

  useEffect(() => {
    if (count < 2) return;
    const timer = setInterval(() => setIndex((i) => (i + 1) % count), 5000);
    return () => clearInterval(timer);
  }, [count]);

  if (count === 0) return null;
  const banner = banners[index];

  const next = () => setIndex((i) => (i + 1) % count);
  const prev = () => setIndex((i) => (i - 1 + count) % count);

  const handleClick = () => {
    if (banner.linkType === 'Category') {
      navigate(`/products?category=${banner.linkValue}`);
    }
  }

  return (
    <Box sx={{ position: 'relative', height: { xs: 180, md: 320 }, borderRadius: 3, overflow: 'hidden', mb: 5 }}>
      <Box
        component='img'
        src={banner.image}
        alt={banner.title}
        sx={{ width: '100%', height: '100%', objectFit: 'cover' }}
      />
      <Box sx={{
        position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center',
        p: { xs: 2, md: 6 }, color: 'white',
        background: 'linear-gradient(90deg, rgba(0,0,0,0.6), rgba(0,0,0,0.05))',
        ...(isRtl && { background: 'linear-gradient(270deg, rgba(0,0,0,0.6), rgba(0,0,0,0.05))' }),
      }}>
        <Typography variant='h4' component='h2' sx={{ fontWeight: 'bold' }}>{banner.title}</Typography>
        <Typography sx={{ mb: 2 }}>{banner.subtitle}</Typography>
        <Box>
          <Button variant='contained' onClick={handleClick}>{t('home.shopNow')}</Button>
        </Box>
      </Box>

      {count > 1 && (
        <>
          <IconButton onClick={isRtl ? next : prev} sx={{ position: 'absolute', top: '50%', left: 8, color: 'white', bgcolor: 'rgba(0,0,0,0.3)' }}>
            <ChevronLeftIcon />
          </IconButton>
          <IconButton onClick={isRtl ? prev : next} sx={{ position: 'absolute', top: '50%', right: 8, color: 'white', bgcolor: 'rgba(0,0,0,0.3)' }}>
            <ChevronRightIcon />
          </IconButton>
          <Box sx={{ position: 'absolute', bottom: 8, width: '100%', display: 'flex', justifyContent: 'center', gap: 1 }}>
            {banners.map((b, i) => (
              <Box
                key={b.id}
                onClick={() => setIndex(i)}
                sx={{ width: 10, height: 10, borderRadius: '50%', cursor: 'pointer', bgcolor: i === index ? 'white' : 'rgba(255,255,255,0.5)' }}
              />
            ))}
          </Box>
        </>
      )}
    </Box>
  )
}