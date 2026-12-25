import { useMutation } from '@tanstack/react-query';
import axiosInstance from '../api/axiosInstance';
import React from 'react'

export default function useResetPassword() {
  const resetPassword = async({email, code, newPassword})=>{
    const response= await axiosInstance.patch('auth/Account/ResetPassword', {email, code, newPassword});
    return response.data;
  }
  return useMutation({
    mutationFn:resetPassword,

  })
}
