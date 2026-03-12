import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Products from './pages/Products'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'

const INITIAL_PRODUCTS = [
  { id: 1, name: "Logitech MX Master 3S Wireless Mouse", price: 99, img: "https://images.pexels.com/photos/7430755/pexels-photo-7430755.jpeg?auto=compress&cs=tinysrgb&w=400" },
  { id: 2, name: "Razer BlackWidow V4 Mechanical Keyboard", price: 169, img: "https://images.pexels.com/photos/841228/pexels-photo-841228.jpeg?auto=compress&cs=tinysrgb&w=400" },
  { id: 3, name: "Acer Predator 27-inch 4K 144Hz Monitor", price: 599, img: "https://images.pexels.com/photos/777001/pexels-photo-777001.jpeg?auto=compress&cs=tinysrgb&w=400" },
  { id: 4, name: "Anker 7-in-1 USB-C Hub Adapter", price: 45, img: "https://m.media-amazon.com/images/I/71Z9T0VgGyL._AC_SL1500_.jpg" },
  { id: 5, name: "Rain Design mStand Laptop Stand", price: 49, img: "https://cdn.mos.cms.futurecdn.net/s4C5VS4UtUX8MmVjuhZA5G.jpg" },
  { id: 6, name: "Logitech C920 HD Pro Webcam", price: 79, img: "https://images.pexels.com/photos/7172701/pexels-photo-7172701.jpeg?auto=compress&cs=tinysrgb&w=400" },
  { id: 7, name: "Blue Yeti USB Condenser Microphone", price: 129, img: "https://images.pexels.com/photos/352505/pexels-photo-352505.jpeg?auto=compress&cs=tinysrgb&w=400" },
  { id: 8, name: "Sony WH-1000XM5 Noise Cancelling Headphones", price: 399, img: "https://images.pexels.com/photos/3394662/pexels-photo-3394662.jpeg?auto=compress&cs=tinysrgb&w=400" },
  { id: 9, name: "SteelSeries QcK Gaming Mousepad (Large)", price: 20, img: "https://m.media-amazon.com/images/I/71iMelPup4L._AC_SX300_SY300_QL70_ML2_.jpg" },
  { id: 10, name: "Samsung T7 2TB External SSD", price: 180, img: "https://m.media-amazon.com/images/I/610Bkgz8AvL._AC_SX679_.jpg" },
  { id: 11, name: "NVIDIA GeForce RTX 5090 Graphics Card", price: 1999, img: "https://www.notebookcheck.net/fileadmin/_processed_/6/d/csm_RTX_5090_29_d126ccf7a8.jpg" },
  { id: 12, name: "Corsair Vengeance 64GB DDR5 RAM (2x32GB)", price: 240, img: "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/1f6bc7ed-66b6-481d-8526-e87a38194ab7.png" },
  { id: 13, name: "Intel Core i9-14900K Processor", price: 589, img: "https://www.tradeinn.com/f/14047/140472438/intel-core-i9-14900k-processor.jpg" },
  { id: 14, name: "ASUS ROG Maximus Z790 Motherboard", price: 629, img: "https://files.pccasegear.com/images/1664257049-ROG-MAXIMUS-Z790-HERO-thb.jpg" },
  { id: 15, name: "Samsung 990 Pro 4TB NVMe SSD", price: 349, img: "https://images.samsung.com/is/image/samsung/p6pim/ca/mz-v9p4t0b-am/gallery/ca-990pro-nvme-m2-ssd-436124-mz-v9p4t0b-am-538881567?$650_519_PNG$" },
  { id: 16, name: "Lian Li PC-O11 Dynamic EVO Case", price: 170, img: "https://www.bhphotovideo.com/images/images2500x2500/lian_li_o11dex_o11_dynamic_evo_atx_1690347.jpg" },
  { id: 17, name: "Seasoni Focus GX-1000W 80+ Gold PSU", price: 160, img: "https://www.clove-technology.com/cdn/shop/files/61cb537755cf8a0371df57ca0e9c051f_2048x.jpg?v=1714140766" },
  { id: 18, name: "NZXT Kraken Elite 360 RGB AIO Cooler", price: 280, img: "https://computechstore.in/wp-content/uploads/2023/06/04_kraken_elite_black_rgb_core_f-2.jpg" },
  { id: 19, name: "Noctua NF-A12x25 PWM Chromax.Black.swap Fan", price: 33, img: "https://product.hstatic.net/200000522285/product/nf_a12_x_25_chromax_black_swap_9_1_69b2bc7432d240758a0cd110f7cbab5b.jpg" },
  { id: 20, name: "TP-Link Archer BE800 WiFi 7 Router", price: 599, img: "https://www.kjell.com/globalassets/productimages/895210_65415_product.jpg?ref=5CFE66C7B8&format=jpg&w=960&h=960&mode=pad" },
  { id: 21, name: "Apple MacBook Pro M3 Max", price: 3499, img: "https://www.apple.com/v/macbook-pro-14-and-16/b/images/overview/m3_chip__fz648v4v6pme_large.jpg" },
  { id: 22, name: "Keychron K2 Mechanical Keyboard", price: 89, img: "https://m.media-amazon.com/images/I/71Y8w8j9j6L._AC_SL1500_.jpg" },
  { id: 23, name: "Dell UltraSharp 32 4K USB-C Hub Monitor", price: 929, img: "https://m.media-amazon.com/images/I/71Q3X-m-m2L._AC_SL1500_.jpg" },
  { id: 24, name: "Elgato Stream Deck MK.2", price: 149, img: "https://m.media-amazon.com/images/I/71x47mN3XBL._AC_SL1500_.jpg" }
];

function App() {
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (product) => {
    setCartItems((prevItems) => {
      const exists = prevItems.find((item) => item.id === product.id);
      if (exists) return prevItems;
      return [...prevItems, product];
    });
  };

  const removeFromCart = (id) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== id));
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const cartCount = cartItems.length;

  return (
    <Router>
      <div className="min-h-screen flex flex-col font-sans">
        <Navbar cartCount={cartCount} />
        <main className="grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products products={INITIAL_PRODUCTS} 
            addToCart={addToCart} />} />
            <Route 
              path="/cart" 
              element={
                <Cart 
                  cartItems={cartItems} 
                  removeFromCart={removeFromCart} 
                />
              } 
            />
            <Route 
              path="/checkout" 
              element={<Checkout cartItems={cartItems} clearCart={clearCart} />} 
            />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
