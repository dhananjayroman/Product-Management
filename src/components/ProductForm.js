import React, { useState } from 'react';
import "../css/productForm.css"

export default function ProductForm({ onAdd }) {
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('');

  const reset = () => {
    setTitle(''); setPrice(''); setCategory(''); setDescription(''); setImage('');
  };

  const submit = (e) => {
    e.preventDefault();
    if (!title.trim() || !price) return alert('Title and price are required');
    const product = {
      title: title.trim(),
      price: Number(price),
      category: category.trim() || 'general',
      description: description.trim(),
      image: image.trim() || 'https://via.placeholder.com/150'
    };
    onAdd(product);
    reset();
  };

  return (
    <form className="product-form" onSubmit={submit}>
      <input placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} />
      <input placeholder="Price (number)" value={price} onChange={e => setPrice(e.target.value)} />
      <input placeholder="Category" value={category} onChange={e => setCategory(e.target.value)} />
      <input placeholder="Image URL (optional)" value={image} onChange={e => setImage(e.target.value)} />
      <textarea placeholder="Short description" value={description} onChange={e => setDescription(e.target.value)} />
      <button className="btn primary" type="submit">Add Product</button>
    </form>
  );
}
