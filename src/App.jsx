 import React from 'react'
import Layout from './pages/Layout'
 import  {Navigate, RouterProvider,createBrowserRouter,createHashRouter} from 'react-router-dom'
import Home from './pages/Home'
import AboutUs from './pages/aboutUs'
import Blog from './pages/blog'
import Details from './pages/Details'
import NotFound from './pages/NotFound'
  export default function App() {

  let router=createHashRouter([

      {path:"/" , element:<Layout/> , children:[
        {path:'/home', element:<Navigate to={"/"}/>},
        {index:true,element:<Home/>},
          {path:"about",element:<AboutUs/>},
          {path:"blog",element:<Blog/>},
          {path:"detail/:id",element:<Details/>},
            {path:"*",element:<NotFound/>},

          
 

      ] }
    ])

   
   return<>
    
     
    <RouterProvider  router={router}  basename="/photographerProject" />
   
   
   
   
   </>  
 }
 