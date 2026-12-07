import React from 'react'
import useProfile from '../../hooks/useProfile'
import { Chip, CircularProgress, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';



const statusColor = (status) => {
  switch (status) {
    case "Active": return "primary";
    case "Delivered": return "success";
    case "Cancelled": return "error";
    default: return "default";
  }
};

export default function ProfileOrders() {
    const {data,isPending, isError} = useProfile();
    const {t} = useTranslation();
    if(isPending){
        return <CircularProgress/>
    }
    if(isError){
        return <Alert severity='error'>{t('orders.loadError')}</Alert>
    }
  return (
    <>
    <Typography variant='h4' sx={{m:2}}>{t('profile.myOrders')}</Typography>
    <TableContainer>
        <Table>
            <TableHead>
                <TableRow>
                    <TableCell>{t('orders.orderNumber')}</TableCell>
                    <TableCell>{t('orders.date')}</TableCell>
                    <TableCell>{t('orders.total')}</TableCell>
                    <TableCell>{t('orders.status')}</TableCell>
                </TableRow>
            </TableHead>
            <TableBody>
                {data.orders.map((order)=>(
                    <TableRow key ={order.id}>
                        <TableCell>{order.id}</TableCell>
                        <TableCell>{new Date(order.orderDate).toLocaleDateString()}</TableCell>
                        <TableCell>${order.amountPaid}</TableCell>
                        <TableCell><Chip  label ={order.status} color = {statusColor(order.status)}/></TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    </TableContainer>

    </>
    
  )
}
