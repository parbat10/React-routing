import React from 'react'
import './Products.css'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom';

const Products = () => {
  const [products, setProducts] = useState([]);
  useEffect(() => {
    async function fetchProducts() {
      const res = await fetch("https://fakestoreapi.com/products");
      const data = await res.json();
      setProducts(data);
    }
    fetchProducts()

  }, []);

return (
  <div className="products-container">
    {products.map(product => (
      <div key={product.id} className="product-card">
        <Link to={`/products/${product.id}`} className="product-link">
          <img src={product.image} alt="" />
          <h3>{product.title}</h3>
          <p>Price: ${product.price}</p>
          <p>Rating: {product.rating.rate}</p>
        </Link>
      </div>
    ))}
  </div>
)
}

export default Products