import { Typography ,Box, Divider, TextField, Button , CircularProgress } from '@mui/material'
import React from 'react'
import useProfile from '../../hooks/useProfile'
import useChangeEmail from '../../hooks/useChangeEmail';
import useChangePassword from '../../hooks/useChangePassword';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { changeEmailSchema, changePasswordSchema } from '../../validation/authSchemas';
import { useTranslation } from 'react-i18next';
import { toast } from 'react-toastify';

export default function ProfileInfo() {
   const {data, isPending,isError} = useProfile();
   console.log(data);
   const {mutate: changeEmail, isPending:isChangingEmail} = useChangeEmail();
   const {mutate: changePassword, isPending: isChangingPassword} =useChangePassword();
   const emailForm = useForm({resolver : yupResolver(changeEmailSchema)});
   const passwordForm = useForm({resolver: yupResolver(changePasswordSchema)});
   const {t} =useTranslation();

   if (isPending) {
    return <CircularProgress />
   }
   if (isError) {
     return <Alert severity='error'>{t('profile.loadError')}</Alert>
   }
   const onChangeEmail = ({ newEmail }) => {
    changeEmail(newEmail, {
      onSuccess: () => {
        toast.success(t('profile.emailSuccess'));
        emailForm.reset();
      },
      onError: (error) => {
        toast.error(error.response?.data?.message || t('profile.emailError'));
      }
    });
  }

  const onChangePassword = ({newPassword})=>{
    changePassword(newPassword,{
        onSuccess:()=>{
            toast.success(t('profile.passwordSuccess'));
            passwordForm.reset();
        },
        onError: (error)=>{
            toast.error(error.response?.data?.message || t('profile.passwordError'));
        }
    });
  }
  const emailErrors = emailForm.formState.errors;
  const passErrors = passwordForm.formState.errors;

  return (
    <Box>
        <Typography variant='h5' sx={{ m: 2 }}>{t('profile.myProfile')}</Typography>
        <Typography  sx={{ m: 2 }}>{t('profile.name')}: {data.fullName}</Typography>
        <Typography sx={{ m: 2 }}>{t('profile.email')}: {data.email}</Typography>
        <Typography sx={{ m: 2 }}>{t('profile.phone')}: {data.phoneNumber}</Typography>
        <Divider sx={{my:4}}/>
        <Typography  sx={{ m: 2 }} variant='h6'>{t('profile.changeEmail')}</Typography>
        <Box component= 'form' onSubmit={emailForm.handleSubmit(onChangeEmail)} noValidate>
            <TextField  label ={t('profile.newEmail')} type = 'email' {...emailForm.register('newEmail')}
            error={!!emailErrors.newEmail}
            helperText={emailErrors.newEmail?.message}
            />
            <Button type = 'submit' variant = 'outlined' disabled = {isChangingEmail} sx={{m:2}}>
                {isChangingEmail ? t('profile.sending') : t('profile.changeEmail')}
            </Button>
        </Box>
        <Divider sx={{ my: 4 }} />
        <Typography  sx={{ m: 2 }} variant='h6'>{t('profile.changePassword')}</Typography>
        <Box component='form' onSubmit={passwordForm.handleSubmit(onChangePassword)} noValidate>
            <TextField label={t('profile.currentPassword')} type ='password' {...passwordForm.register('currentPassword')}
               error={!!passErrors.currentPassword}
               helperText={passErrors.currentPassword?.message}
            />
            <TextField label={t('profile.newPassword')} type ='password' {...passwordForm.register('newPassword')}
               error={!!passErrors.newPassword}
               helperText={passErrors.newPassword?.message}
            />
            <TextField label={t('profile.confirmNewPassword')} type ='password' {...passwordForm.register('confirmNewPassword')}
               error={!!passErrors.confirmNewPassword}
               helperText={passErrors.confirmNewPassword?.message}
            />
            <Button type = 'submit' variant = 'contained' disabled={isChangingPassword} sx={{ m: 2 }}>
                {isChangingPassword ? t('profile.saving') : t('profile.changePassword')}
            </Button>
        </Box>
    </Box>
    
  )
}
