import { useSelector,useDispatch } from "react-redux"
import Card from "../Card"
import { remove } from "../store/cartSlice"
import { toast } from "react-toastify"
export default function Cart() {
    const dispatch = useDispatch()
    const removeFromCart = (id) => {
       dispatch(remove(id)) 
       toast.error('Item removed')

    }
    const productCart = useSelector(state => state.cart)
    return (
        <div className=" text-center text-xl">
            <h1 className="font-bold text-xl">My Cart</h1>
            <p>{productCart.length == 0 ?'No items in the cart':''}</p>
            <div className="grid grid-cols-3 gap-4 p-2">
            {productCart.map(product => (
                <Card
                    key={product.id}
                    head={product.title}
                    body={product.price}
                    img={product.image}
                    onAction={()=>{removeFromCart(product.id)}}
                    buttonLabel='remove from cart'
                />
            ))}
            </div>
        </div>
    )
}