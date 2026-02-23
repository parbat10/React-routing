import React from 'react'
import './EachProduct.css'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom';
import { useParams } from 'react-router-dom';

const EachProduct = () => {
  const { id } = useParams()
  const [product, setProduct] = useState(null)

  useEffect(() => {
    async function fetchSingleProduct() {
      // fetch only ONE product using id
      const res = await fetch(`https://fakestoreapi.com/products/${id}`);
      const data = await res.json();
      setProduct(data);
    }
    fetchSingleProduct();
  }, [id]); // re-fetch if id changes
  if (!product) return <p>Loading...</p>;

  return (
  <div className="single-product">
    <div>
      <img src={product.image} alt={product.title} />
    </div>

    <div className="product-details">
      <h3>{product.title}</h3>
      <p>Price: ${product.price}</p>
      <p>Rating: {product.rating.rate}</p>
      <p>Category: {product.category}</p>
      <p>Description: {product.description}</p>
    </div>
  </div>
)
}

export default EachProduct