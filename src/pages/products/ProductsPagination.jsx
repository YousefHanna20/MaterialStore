import { Box, Pagination, Typography } from '@mui/material'
import React from 'react'
import { useTranslation } from 'react-i18next'

export default function ProductsPagination({ page, totalPages, totalCount, limit, onChange }) {
  const { t } = useTranslation();
  if (totalPages <= 1) return null;

  const from = (page - 1) * limit + 1;
  const to = Math.min(page * limit, totalCount);

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: { xs: 'column', sm: 'row' },
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: 2,
        mt: 4,
        pt: 2,
        borderTop: 1,
        borderColor: 'divider',
      }}
    >
      <Typography variant='body2' color='text.secondary'>
        {t('products.showing', { from, to, total: totalCount })}
      </Typography>

      <Pagination
        count={totalPages}
        page={page}
        onChange={onChange}
        shape='rounded'
        variant='outlined'
        siblingCount={1}
        boundaryCount={1}
        sx={{
          '& .MuiPaginationItem-root': {
            minWidth: 36,
            height: 36,
            borderRadius: 1,
            borderColor: 'divider',
          },
          '& .MuiPaginationItem-root.Mui-selected': {
            bgcolor: 'primary.main',
            color: 'primary.contrastText',
            borderColor: 'primary.main',
            '&:hover': { bgcolor: 'primary.dark' },
          },
        }}
      />
    </Box>
  )
}