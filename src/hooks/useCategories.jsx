import React, { useEffect, useState } from 'react'
import axios from 'axios'
import {useQuery} from "@tanstack/react-query"
import axiosInstance from '../api/axiosInstance';
import { useLanguageStore } from '../store/languageStore';

export default function useCategories() {
    const language = useLanguageStore((state)=> state.language);
    const getCategories = async() => {
   
        const response =await axiosInstance.get("Categories", { params: { page: 1, limit: 50 }});
        return response.data.response.data; 
    }
    return useQuery({
        queryKey: ['Categories' , language],
        queryFn: getCategories,
        staleTime : 1000 * 60 *5
    })
  
}
