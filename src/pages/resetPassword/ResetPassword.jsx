import { Alert, Box, Button, Link as MuiLink, TextField } from '@mui/material'
import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import { Link, useLocation, useNavigate } from 'react-router'
import { useTranslation } from 'react-i18next'
import { toast } from 'react-toastify'
import { resetPasswordSchema } from '../../validation/authSchemas'
import useResetPassword from '../../hooks/useResetPassword'
import useSendCode from '../../hooks/useSendCode'
import AuthCard from '../../components/auth/AuthCard'
import PasswordField from '../../components/auth/PasswordField'

export default function ResetPassword() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const [serverError, setServerError] = useState(null);
  const { mutate: resetPassword, isPending } = useResetPassword();
  const { mutate: sendCode, isPending: isResending } = useSendCode();

  const { register, handleSubmit, getValues, formState: { errors } } = useForm({
    resolver: yupResolver(resetPasswordSchema),
    defaultValues: { email: location.state?.email ?? '' }
  });

  const onSubmit = ({ email, code, newPassword }) => {
    setServerError(null);
    resetPassword({ email, code, newPassword }, {
      onSuccess: (result) => {
        if (result?.success === false) {
          setServerError(result.message || t('auth.somethingWrong'));
          return;
        }
        toast.success(t('auth.resetSuccess'));
        navigate('/login');
      },
      onError: (error) => {
        setServerError(error.response?.data?.message || t('auth.somethingWrong'));
      }
    });
  }

  const handleResend = () => {
    const email = getValues('email');
    if (!email) return;
    sendCode(email, {
      onSuccess: () => toast.success(t('auth.codeSent')),
      onError: (error) => toast.error(error.response?.data?.message || t('auth.somethingWrong')),
    });
  }

  return (
    <AuthCard title={t('auth.resetTitle')} subtitle={t('auth.resetSubtitle')}
      footer={<MuiLink component={Link} to='/login'>{t('auth.backToLogin')}</MuiLink>}
    >
      {serverError && <Alert severity='error' sx={{ mt: 2 }}>{serverError}</Alert>}

      <Box component='form' onSubmit={handleSubmit(onSubmit)} noValidate>
        <TextField label={t('auth.email')} type='email' {...register('email')} error={!!errors.email} helperText={errors.email?.message} />
        <TextField label={t('auth.code')} {...register('code')} error={!!errors.code} helperText={errors.code?.message}
          slotProps={{ htmlInput: { inputMode: 'numeric', maxLength: 4 } }}
        />
        <PasswordField label={t('auth.newPassword')} {...register('newPassword')} error={!!errors.newPassword} helperText={errors.newPassword?.message} />
        <PasswordField label={t('auth.confirmPassword')} {...register('confirmPassword')} error={!!errors.confirmPassword} helperText={errors.confirmPassword?.message} />

        <Button type='submit' variant='contained' size='large' fullWidth disabled={isPending} sx={{ mt: 3 }}>
          {isPending ? t('auth.loading') : t('auth.reset')}
        </Button>
        <Button fullWidth onClick={handleResend} disabled={isResending} sx={{ mt: 1 }}>
          {t('auth.resendCode')}
        </Button>
      </Box>
    </AuthCard>
  )
}
