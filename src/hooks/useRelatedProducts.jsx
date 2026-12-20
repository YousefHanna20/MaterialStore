import React from 'react'
import { useLanguageStore } from '../store/languageStore'
import axiosInstance from '../api/axiosInstance';
import { useQuery } from '@tanstack/react-query';

export default function useRelatedProducts(categoryId) {
  const language = useLanguageStore((state) => state.language);
  const getRelated = async() =>{
    const response = await axiosInstance.get('products',{params: {page: 1, limit: 5, categoryId}});
    return response.data.response.data;
  }
  return useQuery({
    queryKey: ['relatedProducts' , language, categoryId],
    queryFn: getRelated,
    enabled: !! categoryId,
    staleTime: 1000 *60 * 5

  })
}
