import React, { useState } from 'react'
import { useEffect } from 'react';
import style from './Home.module.css'
import Loader from '../Loader/Loader';
export default function Home() {
  const [Products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setIsError] = useState(null);
  

  const getProducts = async () => {
    setLoading(true);
    try {
      const response = await fetch("https://dummyjson.com/products");
      const data = await response.json();
      setProducts(data.products);

    } catch (error) {
        setIsError("Something Went Wrong ...!!!")

    } finally {
        setLoading(false);
        }
  };

  useEffect(() => {
    getProducts();
  }, []);

  if (loading) return <Loader />;
  if(error) return(
    <h2 className='err alert alert-danger text-center'>{error}</h2>
  ) 

  return (
    <section className={style.Products}>
      <div className="container">
        <div className="row">
          {Products.map(product => (
            <div className="col-md-4 border border-1" key={product.id}>
              <div className={style.Products}>
                <img src={product.thumbnail} className="img-fluid" />
                <h2 className="fw-bold">{product.title}</h2>
                <p className="text-warning">Rating: {product.rating}</p>
                <p className="text-dark-emphasis">{product.description}</p>
                <p className="text-secondary">{product.category}</p>
                <span className="fw-bold text-success">
                  Price: {product.price}
                </span>
                <p className="fw-bold text-danger">
                  Discount: {product.discountPercentage}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

