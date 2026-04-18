import React, { useState, useEffect } from 'react';

const Api = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    // 1. Fetch the data from the API
    fetch('https://fakestoreapi.com/products')
      .then(res => res.json())
      .then(json => setProducts(json))
      .catch(err => console.error("Error fetching data:", err));
  }, []);

  return (
    <div style={{ padding: '20px' }}>
      <h1>Store Products</h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '20px' }}>

        {/* 2. Map through the array to access details */}
        {products.map((item) => (
          <div key={item.id} style={{ border: '1px solid #ccc', padding: '10px', borderRadius: '8px' }}>
            <img src={item.image} alt={item.title} style={{ width: '100px', height: '100px', objectFit: 'contain' }} />
            <h3>{item.title}</h3>
            <p><strong>Price:</strong> ${item.price}</p>
            <p>Category: {item.category}</p>
            <p>Rating: {item.rating.rate} ⭐ ({item.rating.count} reviews)</p>
          </div>
        ))}

        
      </div>
    </div>
  );
};

export default Api;