import React, {useState} from "react";
import { Link } from "react-router-dom";
import "./Shopping.css";

const products = {
  men: {
    tshirt: [
      { id: 1, name: "Men T-Shirt", price: "₹499", img: "/image/shirt1.jpg" },
      { id: 2, name: "Printed T-Shirt", price: "₹599", img: "/image/shirt2.jpg" },
      { id: 3, name: "Men T-Shirt", price: "₹550", img: "/image/shirt3.jpg"},
      { id: 4, name: "Men T-Shirt", price: "₹650", img: "/image/shirt4.jpg"},
      { id: 5, name: "Men T-Shirt", price: "₹700", img: "/image/shirt5.jpg"},
      
    ],
    shirt: [
      { id: 6, name: "Formal Shirt", price: "₹999", img: "/image/shirts1.jpg" },
      { id: 7, name: "Casual Shirt", price: "₹799", img: "/image/shirts2.jpg" },
      { id: 8, name: "Casual Shirt", price: "₹899", img: "/image/shirts3.jpg" },
      { id: 9, name: "Casual Shirt", price: "₹699", img: "/image/shirts4.jpg" },
      { id: 10, name: "Casual Shirt", price: "₹599", img: "/image/shirts5.jpg" },
    ],
    jeans: [
      { id: 11, name: "Blue Jeans", price: "₹899", img: "/image/jeens1.jpg" },
      { id: 12, name: "Blue Jeans", price: "₹999", img: "/image/jeens2.jpg" },
      { id: 13, name: "Blue Jeans", price: "₹999", img: "/image/jeens3.jpg" },
      { id: 14, name: "Blue Jeans", price: "₹999", img: "/image/jeens4.jpg" },
      { id: 15, name: "Blue Jeans", price: "₹999", img: "/image/jeens5.jpg" },
    ],
  },

  women: {
    saree: [
      { id: 16, name: "Silk Saree", price: "₹1499", img: "/image/saree1.jpg" },
      { id: 17, name: "Cotton Saree", price: "₹999", img: "/image/saree2.jpg" },
      { id: 18, name: "Cotton Saree", price: "₹1099", img: "/image/saree3.jpg" },
    ],
    kurti: [
      { id: 19, name: "Floral Kurti", price: "₹799", img: "/image/kuruti1.jpg" },
      { id: 20, name: "Printed Kurti", price: "₹899", img: "/image/kuruti2.jpg" },
    ],
    tops: [
      { id: 21, name: "Casual Top", price: "₹499", img: "/image/tops1.jpg" },
      { id: 22, name: "Modern Top", price: "₹599", img: "/image/tops2.jpg" },
    ],
  },

  watch: {
    smart: [
      { id: 23, name: "Smart Watch", price: "₹1499", img: "/image/sm1.jpg" },
      { id: 24, name: "Fitness Band", price: "₹999", img: "/image/sm2.jpg" },
      { id: 25, name: "Smart Band", price: "₹899", img: "/image/sm3.jpg" },
    ],
    analog: [
      { id: 26, name: "Analog Watch", price: "₹1299", img: "/image/a1.jpg" },
      { id: 27, name: "Classic Analog", price: "₹899", img: "/image/a2.jpg" },
      { id: 28, name: "Analog Classic", price: "₹899", img: "/image/a3.jpg" },
    ],
    digital: [
      { id: 29, name: "Digital Watch", price: "₹799", img: "/image/d1.jpg" },
      { id: 30, name: "LED Digital Watch", price: "₹499", img: "/image/d2.jpg" },
    ],
  },
};

const Shopping = () => {
    const [category, setCategory] = useState("men");
  const [sub, setSub] = useState("tshirt"); // default subcategory
  return (
    <div id="shopping-container">
        <div id='about-firstnav'>
                <h1>Dappa-<span id='kart'>Kart</span></h1>
              </div>
              <ul id='about-middle'>
                <li className='middle'>
                  <Link to="/">Home</Link>
                </li >
                <li className='middle'>
                  <Link to="/Shopping">Shopping</Link>
                </li>
                <li className='middle'>
                  <Link to="/About">About</Link>
                </li>
                <li className='middle'>
                  <Link to="/contact">Contact Us</Link>
                </li>
              </ul>
              <ul id='about-last'>
                <li className='middle'>
                  <Link to="/signin">Sign In</Link>
                </li>
              </ul>
              <div id="shop-container">
      <h1>Shopping</h1>

      {/* Main Category Menu */}
      <div id="category-menu">
        <button onClick={() => { setCategory("men"); setSub("tshirt"); }}>Men</button>
        <button onClick={() => { setCategory("women"); setSub("saree"); }}>Women</button>
        <button onClick={() => { setCategory("watch"); setSub("smart"); }}>Watches</button>
      </div>

      {/* Subcategories based on selected main category */}
      <div id="subcategory-menu">
        {Object.keys(products[category]).map((subCat) => (
          <button 
            key={subCat}
            className={sub === subCat ? "active-sub" : ""}
            onClick={() => setSub(subCat)}
          >
            {subCat.toUpperCase()}
          </button>
        ))}
      </div>

      {/* Products */}
      <div id="products-grid">
        {products[category][sub].map((item) => (
          <div key={item.id} className="product-card">
            <img src={item.img} alt={item.name} />
            <h3>{item.name}</h3>
            <p className="price">{item.price}</p>
            <button>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
    </div>
  );
};

export default Shopping;
