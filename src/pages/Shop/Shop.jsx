import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';
import { useProduct } from '../../context/ProductContext';
import ProductCard from '../../components/ProductCard/ProductCard';
import SearchBar from '../../components/SearchBar/SearchBar';
import './Shop.css';

const Shop = () => {
  const { category } = useParams();
  const navigate = useNavigate();
  const { 
    filteredProducts, 
    selectedCategory, 
    setSelectedCategory, 
    sortBy, 
    setSortBy,
    searchQuery,
    setSearchQuery 
  } = useProduct();

  const [visibleCount, setVisibleCount] = useState(12);

  // Sync URL params to context
  useEffect(() => {
    if (category) {
      setSelectedCategory(category);
    } else {
      setSelectedCategory('all');
    }
    // Reset pagination when filter changes
    setVisibleCount(12);
  }, [category, setSelectedCategory]);

  const handleCategoryChange = (newCategory) => {
    if (newCategory === 'all') {
      navigate('/shop');
    } else {
      navigate(`/shop/${newCategory}`);
    }
  };

  const handleLoadMore = () => {
    setVisibleCount(prev => prev + 12);
  };

  const categories = [
    'all', 'flowers', 'bouquets', 'jewellery', 'watches', 'bags', 'beauty', 'accessories', 'home-decor', 'gifts'
  ];

  const currentProducts = filteredProducts.slice(0, visibleCount);

  return (
    <div className="page-layout bg-soft">
      <div className="shop-header">
        <div className="container">
          <h1 className="shop-title">
            {searchQuery 
              ? `Search results for "${searchQuery}"` 
              : category 
                ? category.charAt(0).toUpperCase() + category.slice(1) 
                : 'All Products'}
          </h1>
          <p className="shop-subtitle">
            Showing {Math.min(visibleCount, filteredProducts.length)} of {filteredProducts.length} products
          </p>
        </div>
      </div>

      <div className="container shop-container">
        {/* Sidebar Filters */}
        <aside className="shop-sidebar fade-in">
          <div className="sidebar-widget hide-mobile">
            <h3 className="widget-title">Search</h3>
            <SearchBar placeholder="Search products..." />
          </div>

          <div className="sidebar-widget">
            <h3 className="widget-title">Categories</h3>
            <ul className="category-list">
              {categories.map(cat => (
                <li key={cat}>
                  <button 
                    className={`category-btn ${selectedCategory === cat ? 'active' : ''}`}
                    onClick={() => handleCategoryChange(cat)}
                  >
                    {cat === 'all' ? 'All Categories' : cat.replace('-', ' ')}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* Main Content */}
        <main className="shop-main">
          {/* Top Bar */}
          <div className="shop-toolbar fade-in-up">
            <div className="show-mobile mb-2">
               <SearchBar placeholder="Search..." mobile />
            </div>
            
            <div className="sort-control">
              <label htmlFor="sort">Sort By:</label>
              <select 
                id="sort" 
                className="form-input" 
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="featured">Featured</option>
                <option value="newest">New Arrivals</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>
          </div>

          {/* Product Grid */}
          {filteredProducts.length > 0 ? (
            <>
              <div className="shop-grid">
                {currentProducts.map((product, index) => (
                  <div key={product.id} className="fade-in-up" style={{animationDelay: `${(index % 4) * 0.1}s`}}>
                    <ProductCard product={product} />
                  </div>
                ))}
              </div>

              {visibleCount < filteredProducts.length && (
                <div className="text-center mt-xl">
                  <button className="btn btn-outline btn-lg" onClick={handleLoadMore}>
                    Load More Products
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="empty-state fade-in">
              <div className="empty-icon"><Search size={64} /></div>
              <h3>No products found</h3>
              <p>We couldn't find anything matching your current filters. Try adjusting your search or category.</p>
              <button 
                className="btn btn-primary mt-2"
                onClick={() => {
                  setSearchQuery('');
                  handleCategoryChange('all');
                }}
              >
                Clear All Filters
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Shop;
