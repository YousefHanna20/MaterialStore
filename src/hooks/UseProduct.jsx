import axios from "axios";
import { useQuery } from "@tanstack/react-query";
import axiosInstance from "../api/axiosInstance";
import { useLanguageStore } from "../store/languageStore";

const getProductDetails = async (id) => {
  
  const response = await axiosInstance.get(`Products/${id}`);
  return response.data.response;
};

export default function useProduct(id) {
  const language = useLanguageStore((state)=> state.language);
  return useQuery({
    queryKey: ["product", id ,language],
    queryFn: () => getProductDetails(id), // calls it and returns the result
    staleTime: 1000 * 60 * 5,
  });
}