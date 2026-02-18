import { Route, Routes } from 'react-router-dom'
import './App.css'
import Layout from './layout/layout'
import ProductDetils from './pages/Product/ProductDetils'
import ProductMainpage from './pages/Product/ProductMainpage'
import Home from './pages/Home'
import { useState } from 'react'
import NotFound from './pages/NotFound'
import ProductLayout from './pages/Product/ProductLayout'


function App() {

  const[isAuth,seIsAuth]= useState(false); 
  return (
   <Routes>
    <Route element={<Layout isAuth={isAuth}/>}>
        <Route path='/' element={<Home/>}></Route>
        <Route path='product' element={<ProductLayout/>}>
          <Route index element={<ProductMainpage/>}></Route>
          <Route path=':id' element={<ProductDetils></ProductDetils>}></Route>
        </Route>
        <Route path='*' element={<NotFound></NotFound>}></Route>
    </Route>
   </Routes>
  )
}

export default App
