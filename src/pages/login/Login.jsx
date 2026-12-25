import axios from "axios";
import axiosInstance from "../../api/axiosInstance";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { Container, Box, Typography, TextField, Button, Alert, Link as MuiLink } from "@mui/material";
import { loginSchema } from "../../validation/authSchemas";
import { Link } from "react-router";
import { useNavigate } from "react-router";
import { useAuthStore } from "../../store/useAuthStore";
import { useTranslation } from "react-i18next";
import AuthCard from "../../components/auth/AuthCard";
import PasswordField from "../../components/auth/PasswordField";
export default function Login() {
  const {register , handleSubmit ,formState: {errors , isSubmitting}} = useForm(
    {
      resolver : yupResolver(loginSchema)
    }
  );
  const [serverError, setServerError] = useState(null);
  const [success, setSuccess] = useState(null);
  const login = useAuthStore((state)=> state.login);
  const navigate = useNavigate();
  const {t} = useTranslation();
  const onSubmit = async(data) =>{
    try{
      const response = await axiosInstance.post('auth/Account/Login' , data);
      
      console.log(response);
      setSuccess(true);
      login(response.data.accessToken);
      navigate('/');
      localStorage.setItem('token' ,response.data.accessToken);
    }
    catch(error){
      console.log("server said:", error.response?.data);
     const d = error.response?.data;
     const message =
      d?.message ||
      d?.title ||
      (d?.errors && Object.values(d.errors).flat().join(", ")) ||
      t('auth.somethingWrong');
      setServerError(message);
    }
  }
    return(
      <AuthCard title={t('auth.login')} subtitle={t('auth.loginSubtitle')} footer={
        <Typography variant='body2'>{t('auth.noAccount')}{' '}<MuiLink component={Link} to='/register'>{t('auth.register')}</MuiLink></Typography>
      }>
        {serverError &&<Alert severity="error" sx={{mt:2}}>{serverError}</Alert>}
        <Box component='form' onSubmit={handleSubmit(onSubmit)} noValidate>
          <TextField label={t('auth.email')} type='email' {...register('email')} error={!!errors.email} helperText={errors.email?.message}/>
          <PasswordField label={t('auth.password')}  {...register('password')} error={!!errors.password} helperText={errors.password?.message}/>
          <Box sx={{ textAlign: 'end' }}>
            <MuiLink component={Link} to='/forgotPass' variant="body2">{t('auth.forgot')}</MuiLink>
          </Box>
          <Button type="submit" variant="contained" size="large" fullWidth disabled={isSubmitting} sx={{ mt: 3 }}>
              {isSubmitting ? t('auth.loading') : t('auth.login')}
          </Button>
        </Box>
      
      </AuthCard>
    )
  

}
