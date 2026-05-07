import { createContext, useContext, useState, useMemo } from 'react';
import { products, getProductsByCategory } from '../data/products';

const ProductContext = createContext();

export const useProduct = () => useContext(ProductContext);

export const ProductProvider = ({ children }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('featured');

  // Filter and sort products based on current state
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // 1. Filter by category
    if (selectedCategory !== 'all') {
      result = result.filter(p => p.category === selectedCategory);
    }

    // 2. Filter by search query
    if (searchQuery.trim() !== '') {
      const lowerQuery = searchQuery.toLowerCase();
      result = result.filter(p => 
        p.title.toLowerCase().includes(lowerQuery) || 
        p.description.toLowerCase().includes(lowerQuery) ||
        p.tags.some(tag => tag.toLowerCase().includes(lowerQuery))
      );
    }

    // 3. Sort
    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => {
          const priceA = a.discount ? a.price * (1 - a.discount / 100) : a.price;
          const priceB = b.discount ? b.price * (1 - b.discount / 100) : b.price;
          return priceA - priceB;
        });
        break;
      case 'price-high':
        result.sort((a, b) => {
          const priceA = a.discount ? a.price * (1 - a.discount / 100) : a.price;
          const priceB = b.discount ? b.price * (1 - b.discount / 100) : b.price;
          return priceB - priceA;
        });
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
        result.sort((a, b) => {
          const isNewA = a.tags.includes('new') ? 1 : 0;
          const isNewB = b.tags.includes('new') ? 1 : 0;
          return isNewB - isNewA;
        });
        break;
      case 'featured':
      default:
        // Keep original order, maybe bubble up bestsellers
        result.sort((a, b) => {
           const isBestsellerA = a.tags.includes('bestseller') ? 1 : 0;
           const isBestsellerB = b.tags.includes('bestseller') ? 1 : 0;
           return isBestsellerB - isBestsellerA;
        });
        break;
    }

    return result;
  }, [searchQuery, selectedCategory, sortBy]);

  const getProductById = (id) => {
    return products.find(p => p.id === id) || null;
  };

  const getRelatedProducts = (category, currentProductId, limit = 4) => {
    return products
      .filter(p => p.category === category && p.id !== currentProductId)
      .slice(0, limit);
  };

  const value = {
    products,
    filteredProducts,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    sortBy,
    setSortBy,
    getProductById,
    getRelatedProducts
  };

  return (
    <ProductContext.Provider value={value}>
      {children}
    </ProductContext.Provider>
  );
};
