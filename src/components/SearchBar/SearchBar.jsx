import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { useProduct } from '../../context/ProductContext';
import './SearchBar.css';

const SearchBar = ({ placeholder = "Search for products...", mobile = false }) => {
  const { searchQuery, setSearchQuery } = useProduct();
  const [localQuery, setLocalQuery] = useState(searchQuery);
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    setSearchQuery(localQuery);
    if (localQuery.trim()) {
      navigate('/shop');
    }
  };

  const clearSearch = () => {
    setLocalQuery('');
    setSearchQuery('');
  };

  return (
    <form 
      className={`search-bar ${mobile ? 'search-bar-mobile' : ''}`} 
      onSubmit={handleSearch}
    >
      <div className="search-input-wrapper">
        <span className="search-icon">
          <Search size={18} />
        </span>
        <input
          type="text"
          className="search-input"
          placeholder={placeholder}
          value={localQuery}
          onChange={(e) => setLocalQuery(e.target.value)}
        />
        {localQuery && (
          <button type="button" className="search-clear" onClick={clearSearch}>
            <X size={16} />
          </button>
        )}
      </div>
      <button type="submit" className="search-btn btn btn-primary">
        Search
      </button>
    </form>
  );
};

export default SearchBar;
