import { useMutation, useQueryClient } from '@tanstack/react-query'
import React from 'react'
import authAxiosInstance from '../api/authAxiosInstance';

export default function useChangeEmail() {
    const queryClient = useQueryClient();
    const changeEmail = async({newEmail})=>{
        const response = await authAxiosInstance.patch('Profile/change-email',{
            NewEmail: newEmail,
        })
        return response.data;
    }
  return useMutation({
    mutationFn: changeEmail,
    onSuccess:()=>{
        queryClient.invalidateQueries({queryKey:['profile']})
    }

  }
    
  )
}
