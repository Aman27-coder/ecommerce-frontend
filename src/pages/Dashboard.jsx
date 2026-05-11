import { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");

  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {

    try {

      const response = await axios.get(
        "https://ecommerce-backend-0hl8.onrender.com/products"
      );

      setProducts(response.data);

    } catch (error) {

      console.log(error);

    }
  };

  const addProduct = async (e) => {

    e.preventDefault();

    try {

      await axios.post(
        "https://ecommerce-backend-0hl8.onrender.com",
        {
          name,
          price,
          quantity,
        }
      );

      alert("Product Added Successfully 🚀");

      setName("");
      setPrice("");
      setQuantity("");

      fetchProducts();

    } catch (error) {

      console.log(error);

      alert("Error adding product");
    }
  };

  const deleteProduct = async (id) => {

    try {

      await axios.delete(
        `https://ecommerce-backend-0hl8.onrender.com${id}`
      );

      alert("Product Deleted 🗑️");

      fetchProducts();

    } catch (error) {

      console.log(error);

      alert("Error deleting product");
    }
  };

  const logout = () => {

    localStorage.removeItem("token");

    window.location.href = "/";

  };

  return (

    <div
      style={{
        display: "flex",
        justifyContent: "center",
        marginTop: "50px",
      }}
    >

      <div
        style={{
          width: "600px",
          padding: "30px",
          boxShadow: "0px 0px 10px gray",
          borderRadius: "10px",
        }}
      >

        <h1>Dashboard 🚀</h1>

        <form onSubmit={addProduct}>

          <input
            type="text"
            placeholder="Product Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={{
              width: "100%",
              padding: "12px",
              marginBottom: "20px",
            }}
          />

          <input
            type="number"
            placeholder="Price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            style={{
              width: "100%",
              padding: "12px",
              marginBottom: "20px",
            }}
          />

          <input
            type="number"
            placeholder="Quantity"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            style={{
              width: "100%",
              padding: "12px",
              marginBottom: "20px",
            }}
          />

          <button
            type="submit"
            style={{
              width: "100%",
              padding: "12px",
              backgroundColor: "black",
              color: "white",
              border: "none",
              cursor: "pointer",
              marginBottom: "30px",
            }}
          >
            Add Product
          </button>

        </form>

        <h1>Products</h1>

        {
          products.map((product) => (

            <div
              key={product.id}
              style={{
                border: "1px solid gray",
                padding: "20px",
                marginBottom: "20px",
              }}
            >

              <h2>{product.name}</h2>

              <p>Price: {product.price}</p>

              <p>Quantity: {product.quantity}</p>

              {/* DELETE BUTTON HERE */}

              <button
                onClick={() => deleteProduct(product.id)}
                style={{
                  backgroundColor: "red",
                  color: "white",
                  border: "none",
                  padding: "10px",
                  width: "100%",
                  cursor: "pointer",
                }}
              >
                Delete Product
              </button>

            </div>

          ))
        }

        <button
          onClick={logout}
          style={{
            width: "100%",
            padding: "12px",
            backgroundColor: "darkred",
            color: "white",
            border: "none",
            cursor: "pointer",
          }}
        >
          Logout
        </button>

      </div>

    </div>
  );
}

export default Dashboard;