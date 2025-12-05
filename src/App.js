import React, { useEffect, useState } from 'react';
import { fetchProducts, addProduct, updateProduct, deleteProduct } from './api';
import ProductForm from './components/ProductForm';
import ProductList from './components/ProductList';
import SearchBar from './components/SearchBar';

function App() {
  const [products, setProducts] = useState([]);
  const [query, setQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    setLoading(true);
    try {
      const res = await fetchProducts();
      setProducts(res.data);
    } catch (err) {
      console.error(err);
      alert('Products loading failed. Check console for details.');
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = async (product) => {
    try {
      const res = await addProduct(product);
      // fakestore returns the created resource (mock) — prepend to list
      setProducts(prev => [res.data, ...prev]);
    } catch (err) {
      console.error(err);
      alert('Add product failed.');
    }
  };

  const handleUpdate = async (id, updated) => {
    try {
      const res = await updateProduct(id, updated);
      setProducts(prev => prev.map(p => (p.id === id ? { ...p, ...res.data } : p)));
    } catch (err) {
      console.error(err);
      alert('Update failed.');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;
    try {
      await deleteProduct(id);
      setProducts(prev => prev.filter(p => p.id !== id));
    } catch (err) {
      console.error(err);
      alert('Delete failed.');
    }
  };

  const filtered = products.filter(p => {
    const matchesQuery = p.title?.toLowerCase().includes(query.toLowerCase());
    const matchesCategory = categoryFilter ? p.category === categoryFilter : true;
    return matchesQuery && matchesCategory;
  });

  const categories = Array.from(new Set(products.map(p => p.category))).filter(Boolean);

  return (
    <div className="app">
      <header className="app-header">
        <h1>Product Management Dashboard</h1>
        
      </header>

      <main className="main">
        <section className="controls">
          <ProductForm onAdd={handleAdd} />
          <SearchBar
            query={query}
            onQuery={setQuery}
            categories={categories}
            category={categoryFilter}
            onCategory={setCategoryFilter}
            onRefresh={load}
            loading={loading}
          />
        </section>

        <section className="list">
          {loading ? <p className="center">Loading products...</p> :
            <ProductList products={filtered} onUpdate={handleUpdate} onDelete={handleDelete} />
          }
        </section>
      </main>

      <footer className="footer">
        <div>Built for practical test • Demo app</div>
      </footer>
    </div>
  );
}

export default App;
