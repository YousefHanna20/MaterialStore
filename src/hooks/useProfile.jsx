import React from 'react'
import authAxiosInstance from '../api/authAxiosInstance'
import { useQuery } from '@tanstack/react-query';

export default function useProfile() {
    const getProfile = async()=>{
        const response = await authAxiosInstance.get('profile');
        return response.data;
    }
  return useQuery({
    queryKey:['profile'],
    queryFn: getProfile,
    staleTime: 1000*60*5
    
  });
}
