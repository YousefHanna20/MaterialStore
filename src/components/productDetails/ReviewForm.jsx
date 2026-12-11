import React from 'react'
import { useTranslation } from 'react-i18next'
import useAddReview from '../../hooks/useAddReview';
import { yupResolver } from '@hookform/resolvers/yup';
import { toast } from 'react-toastify';
import { Button, FormHelperText, Rating, TextField, Typography, Box } from '@mui/material';
import { Controller, useForm } from 'react-hook-form';
import { reviewSchema } from '../../validation/authSchemas';

export default function ReviewForm({productId}) {
    const {t} =useTranslation();
    const {mutate: addReview, isPending} = useAddReview();
    const {register, handleSubmit, control, reset, formState: {errors}} = useForm({
        resolver: yupResolver(reviewSchema),
        defaultValues: {rating: null, comment: ''}
    });
    const onSubmit = ({rating, comment}) =>{
        addReview({productId, rating, comment},{
            onSuccess:()=>{
                toast.success(t('reviewForm.success'));
                reset();
            },
            onError: (error)=>{
                toast.error(error.response?.data?.message || t('reviewForm.error'));
            }
        });
    }
  return (
    <Box component = 'form' onSubmit = {handleSubmit(onSubmit)} noValidate sx={{ mt: 3 }}>
        <Typography  variant='h6'>{t('reviewForm.title')}</Typography>
        <Controller 
           name='rating'
           control={control}
           render={({ field }) =>(
            <Rating value={field.value} onChange={(e, newValue) => field.onChange(newValue)} size='large'/>
           )}
        />
        {errors.rating && <FormHelperText>{errors.rating.message}</FormHelperText>}
        <TextField label={t('reviewForm.comment')} multiline rows={3} 
            {...register('comment')} error={!!errors.comment} helperText={errors.comment?.message}
        />
        <Typography variant = 'caption'color='text.secondary' sx={{ display: 'block' }}>{t('reviewForm.note')}</Typography>
        <Button variant='contained' type='submit' disabled={isPending} sx={{ mt: 2 }}>
            {isPending ? t('reviewForm.submitting'): t('reviewForm.submit')}
        </Button>

        

    </Box>
  )
}
