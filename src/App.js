import { useState, useEffect } from 'react';
import axios from 'axios';

import './App.css';


import Header from './components/Header'
import ProductCard from './components/ProductCard'
import Footer from './components/Footer'

const App = () =>{
  const [productsList, setProductsList] = useState([])

  useEffect(()=>{
    const fetchProductsList = async () =>{
      try {
        const response = await axios.get('https://fakestoreapi.com/products')
        setProductsList(response.data)
        console.log(response.data)
      } catch (error){
        console.log(`Error fetching products: ${error.message}`)
      }
    }

    fetchProductsList()
  },[])
  
  return (
    <div className='app-main-container'>
      <Header/>
      <ProductCard products={productsList} />
      <Footer />
    </div>
  )
  
}

export default App;
