// src/components/ProductList.jsx
import product1 from '../assets/product1.jpeg';
import product2 from '../assets/product2.jpeg';
import product3 from '../assets/product3.jpeg';
import product4 from '../assets/product4.jpeg';
import product5 from '../assets/product5.jpeg';
import product6 from '../assets/product6.jpeg';

const products = [
  { src: product1, title: '商品1', price: 2000 },
  { src: product2, title: '商品2', price: 2500 },
  { src: product3, title: '商品3', price: 1800 },
  { src: product4, title: '商品4', price: 3000 },
  { src: product5, title: '商品5', price: 2200 },
  { src: product6, title: '商品6', price: 1900 },
];

export default function ProductList() {
  return (
    <div className="products">
      {products.map((p, i) => (
        <div key={i} className="product">
          <img src={p.src} alt={p.title} />
          <div className="overlay">
            <div className="overlay-text">
              {p.title}<br />¥{p.price}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
