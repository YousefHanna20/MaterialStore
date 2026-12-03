import { Alert, Box, Chip, CircularProgress , Typography} from '@mui/material';
import useCategories from '../../hooks/useCategories';
import CategoryItem from './CategoryItem';
import { useTranslation } from 'react-i18next';
export default function Categories() {
 
  const{data ,isPending , isError, error} = useCategories();
  const {t} = useTranslation();

  if(isPending) return <CircularProgress/>
  if(isError) return <Alert severity='error'>{t("home.loadCategoriesError")}.</Alert>
  return (
    <>
    <Box sx={{mb:4}}>
        <Typography variant = 'h2' component = {'h2'}>{t("home.categories")}</Typography>
        <Box sx = {{display:'grid' , gridTemplateColumns:{
            xs: "repeat(2,1fr)",
            sm:"repeat(3,1fr)",
            md:"repeat(4,1fr)",
           } , gap: 1,
          }}>
            {data.map((category)=> 
            <CategoryItem category = {category} clickable/>
            )}

        </Box>
        
    </Box>
    </>
    
  )
}
