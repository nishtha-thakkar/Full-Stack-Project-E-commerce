import { BrowserRouter, Routes  , Route} from 'react-router-dom'
import './App.css'

import MainLayout from './components/layout/MainLayout'
import Home from './pages/Home'
import ProductDetails from './pages/productDetails'
import Shop from './components/shop/Shop'

function App() {
 
  return (
    <>
     <BrowserRouter>
     <Routes>
     <Route path = "/"  element = {<MainLayout/>} >
     <Route index element = {<Home />} />
     <Route path='products' element = {<Shop/>} />
     <Route path='products/:id' element = {<ProductDetails/>} />
     </Route>

    

     </Routes>
     </BrowserRouter>
    </>
  )
}

export default App
