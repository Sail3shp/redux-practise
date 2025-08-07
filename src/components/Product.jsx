import { useState,useEffect } from "react";
import Card from "../Card";
import { useDispatch } from "react-redux";
import { add } from "../store/cartSlice";
import { toast } from "react-toastify";

export default function Product(){
 const dispatch = useDispatch()
 const [products,setProducts] = useState([])
 useEffect( ()=>{
  const fetchItem = async() => {
    const res = await fetch('https://fakestoreapi.com/products')
    const data = await res.json()
    setProducts(data)
  } 
  fetchItem()
 },[])

 const handleAddToCart = (product)=>{
    dispatch(add(product))
    toast.success('Item added to card')

    //dispatch add action
 }

 console.log(products)
 return(
  <>
    <div className='grid grid-cols-4 gap-6 p-3'>
    {products.map(product => (
      <Card 
        key={product.id}
        head={product.title}
        body={product.price}
        img={product.image}
        onAction={()=>handleAddToCart(product)}
        buttonLabel='Add To Cart'
      
      /> 
    ))} 
    </div>
  </>
 )
}