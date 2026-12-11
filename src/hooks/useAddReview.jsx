import { useMutation, useQueryClient } from '@tanstack/react-query'
import React from 'react'
import authAxiosInstance from '../api/authAxiosInstance';

export default function useAddReview() {
  const queryClient = useQueryClient();
  const addReview = async({productId, rating, comment}) =>{
    await authAxiosInstance.post(`Products/${productId}/reviews` , {
        Rating: rating,
        Comment: comment
    });
    return response.data;
  }
  return useMutation({
    mutationFn: addReview,
    onSuccess:()=>{
        queryClient.invalidateQueries({queryKey: ['product']})
    }
  }
    
  )
}
