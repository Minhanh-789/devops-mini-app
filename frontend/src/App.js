import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import About from "./About";

function Home() {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");

  const loadData = () => {
    fetch("http://localhost:5001/products")
      .then(res => res.json())
      .then(data => setProducts(Array.isArray(data) ? data : []))
      .catch(() => setProducts([]));
  };

  useEffect(() => {
    loadData();
  }, []);

  const addProduct = () => {
    if (!name || !price) {
      alert("Nhập đủ tên và giá!");
      return;
    }

    fetch("http://localhost:5001/products", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ name, price })
    }).then(() => {
      setName("");
      setPrice("");
      loadData();
    });
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>🚀 DevOps Product App</h1>

      <Link to="/about" style={styles.link}>👉 About</Link>

      <div style={styles.card}>
        <input
          style={styles.input}
          placeholder="Tên sản phẩm"
          value={name}
          onChange={e => setName(e.target.value)}
        />
        <input
          style={styles.input}
          placeholder="Giá"
          value={price}
          onChange={e => setPrice(e.target.value)}
        />
        <button style={styles.button} onClick={addProduct}>
          ➕ Add
        </button>
      </div>

      <div style={styles.list}>
        {products.length === 0 ? (
          <p style={{ opacity: 0.6 }}>Chưa có sản phẩm</p>
        ) : (
          products.map(p => (
            <div key={p.id} style={styles.item}>
              <span>{p.name}</span>
              <span>{p.price}₫</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </Router>
  );
}

export default App;

// 🔥 STYLE
const styles = {
  container: {
    maxWidth: "600px",
    margin: "50px auto",
    fontFamily: "Arial",
    textAlign: "center"
  },
  title: {
    marginBottom: "10px"
  },
  link: {
    textDecoration: "none",
    color: "#007bff"
  },
  card: {
    display: "flex",
    gap: "10px",
    marginTop: "20px",
    marginBottom: "20px",
    justifyContent: "center"
  },
  input: {
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #ccc"
  },
  button: {
    padding: "10px 15px",
    border: "none",
    borderRadius: "8px",
    background: "#007bff",
    color: "white",
    cursor: "pointer"
  },
  list: {
    marginTop: "20px"
  },
  item: {
    display: "flex",
    justifyContent: "space-between",
    padding: "12px",
    margin: "5px 0",
    borderRadius: "10px",
    background: "#f5f5f5"
  }
};