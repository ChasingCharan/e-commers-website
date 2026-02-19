import { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { productAPI } from '../api';
import ProductCard from '../components/ProductCard';
import './Products.css';

const CATEGORIES = ['Living Room', 'Bedroom', 'Dining Room', 'Lighting', 'Decor'];
const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest First' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Top Rated' },
];

const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const category = searchParams.get('category') || '';
  const sort = searchParams.get('sort') || 'newest';
  const keyword = searchParams.get('keyword') || '';
  const isFeatured = searchParams.get('isFeatured') || '';
  const isNewArrival = searchParams.get('isNewArrival') || '';
  const minPrice = searchParams.get('minPrice') || '';
  const maxPrice = searchParams.get('maxPrice') || '';

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      const params = { page, sort, limit: 12 };
      if (category) params.category = category;
      if (keyword) params.keyword = keyword;
      if (isFeatured) params.isFeatured = true;
      if (isNewArrival) params.isNewArrival = true;
      if (minPrice) params.minPrice = minPrice;
      if (maxPrice) params.maxPrice = maxPrice;
      const { data } = await productAPI.getAll(params);
      setProducts(data.products);
      setTotal(data.total);
      setPages(data.pages);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [page, category, sort, keyword, isFeatured, isNewArrival, minPrice, maxPrice]);

  useEffect(() => { setPage(1); }, [category, sort, keyword, isFeatured, isNewArrival, minPrice, maxPrice]);
  useEffect(() => { fetchProducts(); window.scrollTo(0, 0); }, [fetchProducts]);

  const updateParam = (key, value) => {
    const p = new URLSearchParams(searchParams);
    if (value) p.set(key, value); else p.delete(key);
    setSearchParams(p);
  };

  const clearFilters = () => setSearchParams({});

  const pageTitle = isFeatured ? 'Featured Pieces' : isNewArrival ? 'New Arrivals' : category ? category : 'All Products';

  return (
    <div className="products-page" style={{ paddingTop: '70px' }}>
      {/* Page Header */}
      <div className="products-header">
        <div className="container products-header__inner">
          <div>
            <h1>{pageTitle}</h1>
            <p>{total} products found</p>
          </div>
          <div className="products-header__controls">
            <button className="btn btn-secondary btn-sm" onClick={() => setFiltersOpen(!filtersOpen)}>
              ☰ Filters
            </button>
            <select className="form-input form-select" style={{ width: 'auto' }} value={sort} onChange={e => updateParam('sort', e.target.value)}>
              {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </div>
        </div>
      </div>

      <div className="container products-layout">
        {/* Sidebar */}
        <aside className={`products-sidebar ${filtersOpen ? 'products-sidebar--open' : ''}`}>
          <div className="products-sidebar__header">
            <h3>Filters</h3>
            <button onClick={clearFilters} className="products-sidebar__clear">Clear All</button>
          </div>

          {/* Search */}
          <div className="filter-section">
            <h4>Search</h4>
            <input className="form-input" placeholder="Search products..." value={keyword} onChange={e => updateParam('keyword', e.target.value)} />
          </div>

          {/* Category */}
          <div className="filter-section">
            <h4>Category</h4>
            <ul className="filter-list">
              <li className={!category ? 'active' : ''} onClick={() => updateParam('category', '')}>All Categories</li>
              {CATEGORIES.map(c => (
                <li key={c} className={category === c ? 'active' : ''} onClick={() => updateParam('category', c)}>{c}</li>
              ))}
            </ul>
          </div>

          {/* Price Range */}
          <div className="filter-section">
            <h4>Price Range</h4>
            <div className="filter-price-row">
              <input className="form-input" type="number" placeholder="Min" value={minPrice} onChange={e => updateParam('minPrice', e.target.value)} />
              <span>—</span>
              <input className="form-input" type="number" placeholder="Max" value={maxPrice} onChange={e => updateParam('maxPrice', e.target.value)} />
            </div>
          </div>

          {/* Special */}
          <div className="filter-section">
            <h4>Special</h4>
            <ul className="filter-list">
              <li className={isFeatured ? 'active' : ''} onClick={() => updateParam('isFeatured', isFeatured ? '' : 'true')}>✦ Featured</li>
              <li className={isNewArrival ? 'active' : ''} onClick={() => updateParam('isNewArrival', isNewArrival ? '' : 'true')}>✨ New Arrivals</li>
            </ul>
          </div>
        </aside>

        {/* Products Grid */}
        <div className="products-content">
          {loading ? (
            <div className="loader"><div className="spinner"></div></div>
          ) : products.length === 0 ? (
            <div className="products-empty">
              <h3>No products found</h3>
              <p>Try adjusting your filters or search terms.</p>
              <button className="btn btn-primary" onClick={clearFilters}>Clear Filters</button>
            </div>
          ) : (
            <>
              <div className="products-grid">{products.map(p => <ProductCard key={p._id} product={p} />)}</div>
              {/* Pagination */}
              {pages > 1 && (
                <div className="products-pagination">
                  {Array.from({ length: pages }, (_, i) => i + 1).map(p => (
                    <button key={p} className={`pagination-btn ${p === page ? 'active' : ''}`} onClick={() => setPage(p)}>{p}</button>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Products;
