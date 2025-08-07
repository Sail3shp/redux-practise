import { Outlet } from "react-router"
import { Provider } from "react-redux"
import NavBar from "./NavBar"
import store from "../store/store"
export default function Layout(){
    return(
        <Provider store={store}>
            <NavBar />

            <main>
                <Outlet />
            </main>
        </Provider>
    )
}