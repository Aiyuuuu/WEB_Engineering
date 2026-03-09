import ProductCard from './components/ProductCard'
import iphone from "./assets/iphone.jpg"

import './App.css'

function App() {

  return (
    <div className="product-container">
      <ProductCard img={iphone} title={"iPhone 16"} price={799}/>
      <ProductCard img={iphone} title={"iPhone 16 Plus"} price={899}/>
      <ProductCard img={iphone} title={"iPhone 16 Pro"} price={999}/>
      <ProductCard img={iphone} title={"iPhone 16 Pro Max"} price={1199}/>
      <ProductCard img={iphone} title={"iPhone SE"} price={429}/>
    </div>
  )
}

export default App




