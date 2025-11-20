import { useEffect, useState } from "react";

const API = {
  GET: "https://fakestoreapi.com/products",
  ADD: "https://fakestoreapi.com/addProduct",
};

export default function App() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ id: null, name: "", price: "", category: "" });
  const [isEditing, setIsEditing] = useState(false);
  const [search, setSearch] = useState("");

  
  const fetchProducts = async () => {
    const res = await fetch(API.GET);
    const data = await res.json();
    setProducts(data);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const addProduct = async (e) => {
    e.preventDefault();

    const res = await fetch(API.ADD, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: form.name,
        price: Number(form.price),
        category: form.category,
      }),
    });

    const data = await res.json();
    setProducts([...products, data]);
    resetForm();
  };

  
  const updateProduct = async (e) => {
    e.preventDefault();

    const res = await fetch(`${API.UPDATE}/${form.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: form.name,
        price: Number(form.price),
        category: form.category,
      }),
    });

    const updated = await res.json();

    setProducts(products.map((p) => (p.id === updated.id ? updated : p)));
    resetForm();
    setIsEditing(false);
  };


  const deleteProduct = async (id) => {
    await fetch(`${API.DELETE}/${id}`, { method: "DELETE" });
    setProducts(products.filter((p) => p.id !== id));
  };

  const resetForm = () => {
    setForm({ id: null, name: "", price: "", category: "" });
  };

 
  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ maxWidth: 800, margin: "0 auto", padding: 20 }}>
      <h1>Product Dashboard</h1>

      {/* Search */}
      <input
        placeholder="Search product..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ padding: 8, width: "100%", marginBottom: 20 }}
      />

      {/* Form */}
      <form onSubmit={isEditing ? updateProduct : addProduct} style={{ marginBottom: 20 }}>
        <input
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          style={{ padding: 8, width: "100%", marginBottom: 10 }}
        />

        <input
          placeholder="Price"
          type="number"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
          style={{ padding: 8, width: "100%", marginBottom: 10 }}
        />

        <input
          placeholder="Category"
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
          style={{ padding: 8, width: "100%", marginBottom: 10 }}
        />

        <button type="submit" style={{ padding: 10, width: "100%", background: "black", color: "white" }}>
          {isEditing ? "Update Product" : "Add Product"}
        </button>
      </form>

      {/* Product Table */}
      <table width="100%" border="1" cellPadding="10">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Price</th>
            <th>Category</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {filtered.map((p) => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.name}</td>
              <td>₹{p.price}</td>
              <td>{p.category}</td>
              <td>
                <button
                  onClick={() => {
                    setIsEditing(true);
                    setForm(p);
                  }}
                >
                  Edit
                </button>

                <button
                  onClick={() => deleteProduct(p.id)}
                  style={{ marginLeft: 10, color: "red" }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
