import "./App.css";
import Product from "./Components/Product.jsx";
import Cart from "./Components/Cart.jsx";
import { useState, useEffect } from "react";
function App() {
  const [data, setData] = useState([]);
  const [error, setError] = useState(null);
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("/data.json");
        if (!response.ok) {
          throw new Error(`Oops...Something went wrong. ${response.status}`);
        }
        const result = await response.json();
        setData(result);
      } catch (error) {
        setError(error.message);
      }
    };
    fetchData();
  }, []);
  return (
    <>
      <div className="container">
        <h1>Desserts</h1>
        <ul>
          {data.map((item) => {
            return (
              <li key={item.name}>
                <Product
                  image={item.image}
                  name={item.name}
                  category={item.category}
                  price={item.price}
                />
              </li>
            );
          })}
        </ul>
      </div>
      <Cart />
    </>
  );
}

export default App;
