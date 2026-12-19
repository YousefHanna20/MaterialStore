import { useQuery } from '@tanstack/react-query'
import React from 'react'
import axiosInstance from '../api/axiosInstance';
import { useLanguageStore } from '../store/languageStore';

export default function useHome() {
  const language = useLanguageStore((state) => state.language);
  const getHome = async() =>{
    const response = await axiosInstance.get('Home', { params: { limit: 4, sectionLimit: 4 } });
    return response.data.response;
  }

  return useQuery({
    queryKey: ['Home', language],
    queryFn: getHome,
    staleTime: 1000 * 60 * 5
  })
}