"use client";
import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";

export default function EditProduct() {
  const router = useRouter();
  const { id } = useParams();
  const [form, setForm] = useState({ name: "", price: "", category: "" });

  useEffect(() => {
    fetch(`http://localhost:5000/api/products`)
      .then((res) => res.json())
      .then((data) => {
        const product = data.find((p: any) => p.id == id);
        if (product) setForm(product);
      });
  }, [id]);

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    await fetch(`http://localhost:5000/api/products/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    router.push("/products");
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Edit Product</h1>
      <input name="name" value={form.name} onChange={handleChange} />
      <input name="price" value={form.price} onChange={handleChange} />
      <input name="category" value={form.category} onChange={handleChange} />
      <button onClick={handleSubmit}>Update</button>
    </div>
  );
}
