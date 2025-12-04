import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Product from "./Product"
import Single from './Single'
import ApiStore from './store/apiStore'
import Cart from './Cart'
import Protected from './Protected'
import Signup from './Signup'
import OrderForm from './OrderForm'
import WishList from './WishList'
import New from './AddressForm'
import AddressForm from './AddressForm'

function App() {
  

  return (
    <>
      <BrowserRouter>
      <Routes>
        <Route path='/' element={<Protected><Product/></Protected>}/>
        <Route path='/cart' element={<Cart/>}/>
        <Route path='/singleProduct/:id' element={<Single/>}/>
        <Route path='/signup' element={<Signup/>}/>
        <Route path='/orderForm' element={<OrderForm/>} />
        <Route path='/wishList' element={<WishList/>} />
        <Route path='/address' element={<AddressForm/>}/>
      </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
