import {useQuery} from '@tanstack/react-query'
import axios from 'axios'
import axiosInstance from '../api/axiosInstance';
import { useLanguageStore } from '../store/languageStore';

export const UseProducts = ({ page, limit, sortBy, ascending, categoryId }) => {
  const language = useLanguageStore((state)=> state.language);
  const getProducts = async ()=>{
    const response = await axiosInstance.get('Products' , { params: { page, limit, sortBy, ascending, categoryId  } });
    console.log('full products response:', response.data);
    return response.data.response ;
  }

  return  useQuery({
    queryKey: ['Products', language ,page, limit, sortBy, ascending, categoryId ],
    queryFn:getProducts ,
    staleTime: 1000 *60*5
    
  })
}
