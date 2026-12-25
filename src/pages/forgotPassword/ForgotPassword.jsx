import axios from "axios";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { Container, Box, Typography, TextField, Button, Alert, Link as MuiLink } from "@mui/material";
import { forgotPasswordSchema } from "../../validation/authSchemas";
import useSendCode from '../../hooks/useSendCode';
import { Link, useNavigate } from "react-router";
import { useTranslation } from "react-i18next";
import { toast } from "react-toastify";
import AuthCard from "../../components/auth/AuthCard";

export default function ForgotPassword() {
  const {t} =useTranslation();
  const navigate = useNavigate();
  const {register , handleSubmit ,formState: {errors , isSubmitting}} = useForm(
    {
      resolver : yupResolver(forgotPasswordSchema)
    }
  );
  const [serverError, setServerError] = useState(null);
   const { mutate: sendCode, isPending } = useSendCode();
  const [success, setSuccess] = useState(null);
  const onSubmit = ({ email }) =>{
    setServerError(null);
    sendCode(email, {
      onSuccess: (result) =>{
        if(result?.success === false){
          setServerError(result.message || t('auth.somethingWrong'));
          return;
        }
         toast.success(t('auth.codeSent'), { autoClose: 5000 });
         navigate('/resetPass', { state: { email } });
      },
      onError: (error)=>{
        setServerError(error.response?.data?.message || t('auth.somethingWrong'))
        console.log('sendCode error:', error.response?.status, error.response?.data, error.message);
      }
    });
  }
    return(
      <AuthCard title={t('auth.forgotTitle')} subtitle={t('auth.forgotSubtitle')} footer={
        <MuiLink component={Link} to='/login'>{t('auth.backToLogin')}</MuiLink>
      }>
         {serverError && <Alert severity='error' sx={{ mt: 2 }}>{serverError}</Alert>}
         {success? <Alert severity='success'>{success}</Alert>: ""}
          <Box component = 'form' onSubmit = {handleSubmit(onSubmit)} noValidate>
            <TextField label = {t('auth.email')} type="email"  {...register('email')} error = {!!errors.email} helperText ={errors.email?.message}/>
            <Button type = 'submit' variant = 'contained' size="large" fullWidth sx = {{mt:3}} disabled = {isSubmitting}>
              {isSubmitting? t('auth.sending') : t('auth.sendCode')}
            </Button>   
        </Box>
      </AuthCard>
       
      
    )
  

}
