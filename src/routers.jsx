import {createBrowserRouter} from "react-router"
import MainLayout from "./layouts/MainLayout"
import AuthLayout from "./layouts/AuthLayout"
import Login from './pages/login/Login'
import Home from './pages/home/Home'
import Register from './pages/register/Register'
import ForgotPassword from "./pages/forgotPassword/ForgotPassword"
import ResetPassword from './pages/resetPassword/ResetPassword'
import ProductDetails from './pages/productDetails/ProductDetails'
import Cart from './pages/cart/Cart'
import Checkout from "./pages/checkout/Checkout"
import ProtectedRouter from "./ProtectedRouter"
import ProfileLayout from "./pages/profile/ProfileLayout"
import ProfileInfo from "./pages/profile/ProfileInfo"
import ProfileOrders from "./pages/profile/ProfileOrders"
import Categories from './pages/categories/Categories'
import ProductsPage from './pages/products/ProductsPage'

const router = createBrowserRouter([
    {
        path : '/',
        element: <MainLayout/> , 
        children: [
            {
              index:true , element: <Home/>
            },
            {
               path: 'products', element: <ProductsPage/>
            },
            {
                path: 'products/:id' , element: <ProductDetails/>
            },
            {
                path: 'categories' , element: <Categories/>
            },
            {
                element:<ProtectedRouter/>,
                children: [
                    {
                        path:'cart' , element: <Cart/>
                    },
                    {
                        path:'checkout', element: <Checkout/>
                    },
                    {
                        path: 'profile',
                        element: <ProfileLayout/>,
                        children:[
                            {index:true , element: <ProfileInfo/>},
                            {path: 'orders' , element: <ProfileOrders/>},
                        ]
                    }
                ]
            }
        ] 
    },
    {
        element:<AuthLayout/> ,
        children:[
            {
                path:'/login' , element: <Login/>
            },
            {
                path:'/register' , element: <Register/>
            },
            {
                path: '/forgotPass' , element: <ForgotPassword/>
            },
            {
                path:'/resetPass' , element: <ResetPassword/>
            }

        ]
    }
])
export default router 
