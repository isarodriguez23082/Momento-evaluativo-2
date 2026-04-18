import React from 'react';
import './Products.css';

const Products = () => {
 
  const productList = [
    { id: 1, name: 'Urban Basic T-Shirt', price: 29, desc: '100% Organic Cotton', icon: '👕' },
    { id: 2, name: 'Slim Fit Jeans', price: 89, desc: 'Premium stretch denim', icon: '👖' },
    { id: 3, name: 'Oversize Hoodie', price: 65, desc: 'French Terry Cotton', icon: '🧥' },
    { id: 4, name: 'Bomber Jacket', price: 120, desc: 'Water resistant nylon', icon: '🧥' },
    { id: 5, name: 'Snapback Cap', price: 35, desc: 'Premium embroidery', icon: '🧢' },
    { id: 6, name: 'Urban Sneakers', price: 95, desc: 'Anti-slip rubber sole', icon: '👟' },
  ];

  return (
    <section className="products-container">
      <h2 className="products-title">OUR COLLECTION</h2>
      <p className="products-subtitle">Urban style for every occasion</p>
      
      <div className="products-grid">
        {productList.map((product) => (
          <div key={product.id} className="product-card">
            <div className="product-image-placeholder">
        
              <span>{product.icon}</span>
            </div>
            <div className="product-info">
              <h3>{product.name}</h3>
              <p>{product.desc}</p>
              <div className="product-footer">
                <span className="price">€{product.price}</span>
                <button className="btn-add" onClick={() => console.log(`Added ${product.name}`)}>
                  ADD
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Products;