import { useMutation } from '@tanstack/react-query';
import axiosInstance from '../api/axiosInstance';
import React from 'react'

export default function useSendCode() {
  const sendCode = async(email)=>{
    const response = await axiosInstance.post('auth/Account/SendCode', {email});
    return response.data;

  }
  return useMutation({
    mutationFn:sendCode,

  })
}
