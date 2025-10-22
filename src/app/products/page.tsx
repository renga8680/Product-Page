"use client";
import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";


export default function ProductsPage() {
  const [products, setProducts] = useState<any[]>([]);
  const { id } = useParams();

  console.log("id--",id)

  const fetchProducts = async () => {
    const res = await fetch("http://localhost:5000/api/products");
    const data = await res.json();
    setProducts(data);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async (id: number) => {
    if (confirm("Delete this product?")) {
      await fetch(`http://localhost:5000/api/products/${id}`, { method: "DELETE" });
      fetchProducts();
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Product List</h1>
      <a href="/products/create">+ Add Product</a>

      <table border={1} cellPadding={8} style={{ marginTop: 20 }}>
        <thead style={{ background: "#eee" }}>
          <tr>
            <th>ID</th><th>Name</th><th>Price</th><th>Category</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.name}</td>
              <td>{p.price}</td>
              <td>{p.category}</td>
              <td>
                <a href={`/products/${p.id}/edit`}>Edit</a>{" "}
                <button onClick={() => handleDelete(p.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
