
import './App.css'
import Navbar from './components/Navbar'
import ProductCard from './components/ProductCard'

function App() {

  const products = [
    {
      id: 101,
      name: "Wireless Headphones",
      price: 2500,
      image: "https://images.unsplash.com/photo-1487215078519-e21cc028cb29?w=500&auto=format&fit=crop&q=60",
      available: true
    },
    {
      id: 102,
      name: "Xiomi Smart Watch",
      price: 4500,
      image: "https://images.unsplash.com/photo-1656053209629-8bdf3e494f91?w=500&auto=format&fit=crop&q=60",
      available: false
    },
    {
      id: 103,
      name: "Gaming Mouse",
      price: 1800,
      image: "https://images.unsplash.com/photo-1613141412501-9012977f1969?w=500&auto=format&fit=crop&q=60",
      available: true
    },
    {
      id: 104,
      name: "Keyboard",
      price: 2200,
      image: "https://images.unsplash.com/photo-1636858507939-acc6b17bda52?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
      available: true
    },
    {
      id: 105,
      name: "Laptop",
      price: 85000,
      image: "https://plus.unsplash.com/premium_photo-1733317312273-a37561012283?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
      available: false
    },
    {
      id: 106,
      name: "Camera",
      price: 35000,
      image: "https://images.unsplash.com/photo-1548552554-ac8ad1b37d6b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
      available: true
    }
  ]

  
return (
  <>
    <Navbar />

    <section id="home" className="home-section">
      <div className="home-content">
        <h1>Welcome to Hi..Tech Store</h1>

        <p>
          Discover the latest technology and explore
          amazing gadgets at affordable prices.
        </p>

        <a href="#products" className="shop-btn">
          Explore Products
        </a>
      </div>

      <div className="home-image">
        <img
          src="https://images.unsplash.com/photo-1498049794561-7780e7231661?w=900"
          alt="Electronic gadgets"
        />
      </div>
    </section>

    <section id="products" className="main-section">
      <h1>Our Products</h1>

      <p className="subtitle">
        Explore our latest collection of products.
      </p>

      <div className="product-list">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            name={product.name}
            price={product.price}
            image={product.image}
            available={product.available}
          />
        ))}
      </div>
    </section>

    <section id="about" className="about-section">
      <div className="about-image">
        <img
          src="https://images.unsplash.com/photo-1550009158-9ebf69173e03?w=900"
          alt="Technology products"
        />
      </div>

      <div className="about-content">
        <h1>About Our Store</h1>

        <p>
          Welcome to Hi..Tech Store! We are a product
          display platform where you can explore different
          electronic gadgets and discover their prices
          and availability.
        </p>

        <p>
          Our goal is to make product browsing simple,
          easy and enjoyable for everyone.
        </p>

        <a href="#products" className="shop-btn">
          View Products
        </a>
      </div>
    </section>
  </>
)}


export default App
