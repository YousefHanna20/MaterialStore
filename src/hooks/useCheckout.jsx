import { useMutation, useQueryClient } from '@tanstack/react-query'
import React from 'react'
import authAxiosInstance from '../api/authAxiosInstance';
export default function useCheckout(){
    const queryClient = useQueryClient();
    const checkout = async(paymentMethod)=>{
        const response = await authAxiosInstance.post('/Checkouts', {
            PaymentMethod:paymentMethod
        })
        return response.data;
    }
    return useMutation({
        mutationFn: checkout,
        onSuccess:()=>{
            queryClient.invalidateQueries({queryKey:['cart']})
            queryClient.invalidateQueries({queryKey:['profile']})
        }
    })
}