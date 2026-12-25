import axios from "axios";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { Container, Box, Typography, TextField, Button, Alert, Link as MuiLink } from "@mui/material";
import { registerSchema } from "../../validation/authSchemas";
import { Link, useNavigate } from "react-router";
import { useTranslation } from "react-i18next";
import axiosInstance from "../../api/axiosInstance";
import { toast } from "react-toastify";
import AuthCard from "../../components/auth/AuthCard";
import PasswordField from "../../components/auth/PasswordField";

export default function Register() {
  const {t} =useTranslation();
  const navigate = useNavigate();
  const {register , handleSubmit ,formState: {errors , isSubmitting}} = useForm(
    {
      resolver : yupResolver(registerSchema)
    }
  );
  const [serverError, setServerError] = useState(null);
  const [success, setSuccess] = useState(null);
  const onSubmit = async(data) =>{
    setServerError(null);
    try{
      const response = await axiosInstance.post('auth/Account/Register' , data);
      toast.success(t('auth.registerSuccess'), {autoClose: 5000});
      navigate('/login')
      setSuccess("Done")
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
        <Typography variant="body2" >{t('auth.haveAccount')}{' '}
          <MuiLink component={Link} to='/login' >{t('auth.login')}</MuiLink>
        </Typography>
      }>
        {serverError? <Alert severity='error'>{serverError}.</Alert>: ""}
         <Box component = 'form' onSubmit = {handleSubmit(onSubmit)} noValidate>
            <TextField label = {t('auth.fullName')}  {...register('fullName')} error = {!!errors.fullName} helperText ={errors.fullName?.message}/>
            <TextField label = {t('auth.userName')}  {...register('userName')} error = {errors.userName} helperText ={errors.userName?.message}/>
            <TextField label = {t('auth.email')}  {...register('email')} error = {errors.email} helperText ={errors.email?.message}/>
            <TextField label = {t('auth.phone')}  {...register('phoneNumber')} error = {errors.phoneNumber} helperText ={errors.phoneNumber?.message}/>
            <PasswordField label = {t('auth.password')}  {...register('password')} error = {errors.password} helperText ={errors.password?.message}/>
            <Button type = 'submit' variant = 'contained' size="large" fullWidth sx = {{mt:3}} disabled = {isSubmitting}>
              {isSubmitting? t('auth.loading') :  t('auth.register')}
            </Button>           
          </Box>
      </AuthCard>
    )
  

}
