import React, { useState, useEffect } from 'react';
import { apiService } from '../services/api';
import { Product } from '../types';
import DataTable from '../components/DataTable';

const ProductManagement: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const categories = [
    { id: 'Electronics', label: 'Electronics', icon: '🖥️' },
    { id: 'Fashion', label: 'Fashion (Clothing & Accessories)', icon: '👕' },
    { id: 'Home & Kitchen', label: 'Home & Kitchen', icon: '🏠' },
    { id: 'Beauty & Personal Care', label: 'Beauty & Personal Care', icon: '✨' },
    { id: 'Grocery & Essentials', label: 'Grocery & Essentials', icon: '🛒' },
    { id: 'Books & Stationery', label: 'Books & Stationery', icon: '📓' },
    { id: 'Sports & Fitness', label: 'Sports & Fitness', icon: '🏆' },
    { id: 'Toys, Baby & Kids', label: 'Toys, Baby & Kids', icon: '🧩' },
    { id: 'Automotive', label: 'Automotive', icon: '🚘' },
    { id: 'Health & Wellness', label: 'Health & Wellness', icon: '🩺' },
    { id: 'Office Supplies', label: 'Office Supplies', icon: '💼' },
    { id: 'Pet Supplies', label: 'Pet Supplies', icon: '🐾' },
    { id: 'Others', label: 'Others', icon: '🏷️' },
  ];





  const fetchProducts = async () => {
    try {
      setLoading(true);
      const data = await apiService.getProducts({});
      setProducts(data);
    } catch (err) {
      console.error('Error fetching products:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    if (!selectedCategory || selectedCategory === 'All') {
      setFilteredProducts(products);
    } else if (selectedCategory === 'Others') {
      const mainCats = categories.map(c => c.id).filter(id => id !== 'Others');
      setFilteredProducts(products.filter(p => !mainCats.includes(p.category)));
    } else if (selectedCategory === 'Fashion') {
        setFilteredProducts(products.filter(p => p.category === 'Fashion' || p.category === 'Clothing' || p.category === 'Accessories' || p.category === "Men's Clothing" || p.category === "Women's Clothing"));
    } else if (selectedCategory === 'Toys, Baby & Kids') {
        setFilteredProducts(products.filter(p => p.category === 'Toys' || p.category === 'Baby' || p.category === 'Kids' || p.category === 'Toys, Baby & Kids'));
    } else {
      setFilteredProducts(products.filter(p => p.category === selectedCategory));
    }
  }, [selectedCategory, products]);




  const columns = [
    { 
      key: 'name', 
      label: 'Product Details', 
      sortable: true,
      render: (val: string, row: Product) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ width: 44, height: 44, background: 'var(--bg-main)', borderRadius: 'var(--radius-sm)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.25rem', border: '1px solid var(--border-color)' }}>
            {row.category === 'Electronics' ? '💻' : row.category === 'Clothing' ? '👕' : '📦'}
          </div>
          <div>
            <div style={{ fontWeight: 700, color: 'var(--text-main)' }}>{val}</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>ID: {row._id?.slice(-8).toUpperCase()}</div>
          </div>
        </div>
      )
    },
    { 
      key: 'category', 
      label: 'Category', 
      sortable: true,
      render: (val: string, row: Product) => (
        <div>
          <div>{val}</div>
          <div style={{ fontSize: '0.7rem', opacity: 0.5 }}>{row.subcategory || 'General'}</div>
        </div>
      )
    },
    { 
      key: 'price', 
      label: 'Price', 
      sortable: true,
      render: (val: number) => <span style={{ fontWeight: 600 }}>₹{val.toLocaleString()}</span>
    },
    { 
      key: 'status', 
      label: 'Visibility', 
      sortable: true,
      render: (val: string) => (
        <span className={`badge badge-${val === 'active' ? 'success' : val === 'pending_approval' ? 'warning' : 'error'}`}>
          {val ? val.replace('_', ' ').toUpperCase() : 'UNKNOWN'}
        </span>
      )
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (_: any, row: Product) => (
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button 
            className="btn btn-secondary" 
            style={{ padding: '0.4rem 0.6rem', fontSize: '0.75rem' }}
            onClick={() => alert(`Editing Product: ${row.name}\nRedirecting to SKU modification portal...`)}
          >
            Edit
          </button>
          <button 
            className="btn btn-secondary" 
            style={{ padding: '0.4rem 0.6rem', fontSize: '0.75rem', color: 'var(--error)' }}
            onClick={() => {
              if(window.confirm(`Permanently remove ${row.name}? This cannot be undone.`)) {
                setProducts(prev => prev.filter(p => p._id !== row._id));
                alert('Product removed specifically from our catalogue.');
              }
            }}
          >
            🗑️
          </button>
        </div>
      )
    }
  ];

  const filters = [
    { key: 'status', label: 'Visibility', options: ['active', 'inactive', 'pending_approval', 'draft'] }
  ];


  if (!selectedCategory) {
    return (
      <div className="fade-in">
        <div className="section-header">
          <div>
            <h2 className="section-title">Product Catalog</h2>
            <p style={{ color: 'var(--text-muted)', marginTop: '0.25rem' }}>Select a category to view and manage your inventory dashboard</p>
          </div>
        </div>

        <div className="category-grid">
          {categories.map((cat) => (
            <div 
              key={cat.id} 
              className="category-card"
              onClick={() => setSelectedCategory(cat.id)}
            >
              <div className="category-icon">{cat.icon}</div>
              <div className="category-name">{cat.label}</div>
              <div className="category-count">
                {products.filter(p => {
                    if (cat.id === 'Others') {
                        const mainCats = categories.map(c => c.id).filter(id => id !== 'Others');
                        return !mainCats.includes(p.category);
                    }
                    if (cat.id === 'Fashion') return ['Fashion', 'Clothing', 'Accessories', "Men's Clothing", "Women's Clothing"].includes(p.category);
                    if (cat.id === 'Toys, Baby & Kids') return ['Toys', 'Baby', 'Kids'].includes(p.category);
                    return p.category === cat.id;
                }).length} Variants
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  const activeCatObj = categories.find(c => c.id === selectedCategory);

  return (
    <div className="fade-in">
      <div className="section-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <button 
            className="btn btn-secondary" 
            style={{ borderRadius: '50%', width: '40px', height: '40px', padding: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            onClick={() => setSelectedCategory(null)}
          >
            ←
          </button>
          <div>
            <h2 className="section-title">
                <span style={{ fontSize: '1.5rem', marginRight: '0.75rem' }}>{activeCatObj?.icon}</span>
                {selectedCategory}
            </h2>
            <p style={{ color: 'var(--text-muted)', marginTop: '0.25rem' }}>Inventory & Sales Metrics for {selectedCategory}</p>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem', marginBottom: '2.5rem' }}>
        <div className="category-card" style={{ cursor: 'default', alignItems: 'flex-start', padding: '1.25rem' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Total Skus</span>
            <span style={{ fontSize: '1.75rem', fontWeight: 800 }}>{filteredProducts.length}</span>
        </div>
        <div className="category-card" style={{ cursor: 'default', alignItems: 'flex-start', padding: '1.25rem' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Average Price</span>
            <span style={{ fontSize: '1.75rem', fontWeight: 800 }}>
                ₹{filteredProducts.length > 0 
                  ? (filteredProducts.reduce((acc, p) => acc + p.price, 0) / filteredProducts.length).toFixed(2)
                  : '0.00'}
            </span>
        </div>
        <div className="category-card" style={{ cursor: 'default', alignItems: 'flex-start', padding: '1.25rem' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Active Listing</span>
            <span style={{ fontSize: '1.75rem', fontWeight: 800 }}>{filteredProducts.filter(p => p.status === 'active').length}</span>
        </div>
        <div className="category-card" style={{ cursor: 'default', alignItems: 'flex-start', padding: '1.25rem' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Need Restock</span>
            <span style={{ fontSize: '1.75rem', fontWeight: 800 }}>{Math.floor(filteredProducts.length * 0.15)}</span>
        </div>
      </div>

      <DataTable 
        data={filteredProducts} 
        columns={columns} 
        title={`${selectedCategory} Inventory`} 
        loading={loading}
        filters={filters}
        searchPlaceholder={`Search within ${selectedCategory}...`}
      />
    </div>
  );
};

export default ProductManagement;
