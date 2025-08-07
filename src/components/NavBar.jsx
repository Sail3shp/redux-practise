import { NavLink } from "react-router"
import { useSelector } from "react-redux"
export default function NavBar() {
    const cartProducts = useSelector(state=>state.cart)


    return (
        <nav className="flex gap-2 justify-around shadow-lg h-20 text-center items-center">
            <div className=" flex p-2 gap-4 text-center items-center">
                <NavLink
                    to='/'
                    className="font-extrabold text-3xl">Ecom</NavLink>
                <NavLink
                    to="/"
                    className='mx-4 '
                >
                    Product
                </NavLink>
            </div>
            <NavLink
                to="/cart"
                className='flex-1 p-2 text-right'
            >
                My Bag {cartProducts.length}
            </NavLink>


        </nav>
    )
}