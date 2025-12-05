import React, { useState } from 'react';
import "../css/productList.css"
import "../css/flipkart-theme.css";


function Row({ p, onDelete, onUpdate }) {
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({
    title: p.title || '',
    price: p.price || '',
    category: p.category || '',
    description: p.description || ''
  });

  const save = () => {
    // basic validation
    if (!form.title.trim() || !form.price) return alert('Title and price required');
    onUpdate(p.id, { ...form, price: Number(form.price) });
    setEditing(false);
  };

  return (
    <div className="card">
      <img src={p.image || 'https://via.placeholder.com/120'} alt={p.title} />
      <div className="card-body">
        {!editing ? (
          <>
            <h3>{p.title}</h3>
            <div className="meta">
              <span className="price">₹{p.price}</span>
              <span className="cat">{p.category}</span>
            </div>
            
            <div className="actions">
              <button className="btn" onClick={() => setEditing(true)}>Edit</button>
              <button className="btn danger" onClick={() => onDelete(p.id)}>Delete</button>
            </div>
          </>
        ) : (
          <>
            <input value={form.title} onChange={e => setForm({...form, title: e.target.value})} />
            <input value={form.price} onChange={e => setForm({...form, price: e.target.value})} />
            <input value={form.category} onChange={e => setForm({...form, category: e.target.value})} />
            <textarea value={form.description} onChange={e => setForm({...form, description: e.target.value})} />
            <div className="actions">
              <button className="btn primary" onClick={save}>Save</button>
              <button className="btn" onClick={() => setEditing(false)}>Cancel</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default function ProductList({ products, onUpdate, onDelete }) {
  if (!products.length) return <p className="center">No products found.</p>;
  return (
     <div className="product-container">
    <div className="grid">
      {products.map(p => <Row key={p.id} p={p} onUpdate={onUpdate} onDelete={onDelete} />)}
    </div>
    </div>

  );
}
