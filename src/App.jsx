import Layout from './components/Layout'
import Dashboard from './components/Dashboard'
import Cart from './components/Cart'
import { createBrowserRouter,createRoutesFromElements, RouterProvider,Route } from 'react-router'

function App() {
  const router = createBrowserRouter(createRoutesFromElements(
    <Route path='/' element={<Layout />}>
      <Route index element={<Dashboard />}></Route>
      <Route path='/cart' element={<Cart />}></Route>
      
    </Route>
  ))
 
  return(
    <div>
      <RouterProvider router={router} />
    </div>
  )
}

export default App
