import {useQuery} from '@tanstack/react-query'
import axios from 'axios'
import axiosInstance from '../api/axiosInstance';
import { useLanguageStore } from '../store/languageStore';

export const UseProducts = () => {
  const language = useLanguageStore((state)=> state.language);
  const getProducts = async ()=>{
    const response = await axiosInstance.get('Products' , { params: { page: 1, limit: 10 } });
    console.log('full products response:', response.data);
    return response.data.response.data ;
  }

  return  useQuery({
    queryKey: ['Products', language],
    queryFn:getProducts ,
    staleTime: 1000 *60*5
    
  })
}
