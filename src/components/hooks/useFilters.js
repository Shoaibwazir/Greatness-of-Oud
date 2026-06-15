import { useState, useMemo } from 'react';

export const useFilters = (products) => {
  const [selectedFamily, setSelectedFamily] = useState('All');
  const [sortBy, setSortBy] = useState('default');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredAndSortedProducts = useMemo(() => {
    let filtered = [...products];

    // Filter by scent family
    if (selectedFamily !== 'All') {
      filtered = filtered.filter(p => p.scentFamily === selectedFamily);
    }

    // Filter by search
    if (searchQuery) {
      filtered = filtered.filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.brand.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Sort
    switch (sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'name-asc':
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      default:
        break;
    }

    return filtered;
  }, [products, selectedFamily, sortBy, searchQuery]);

  return {
    selectedFamily,
    setSelectedFamily,
    sortBy,
    setSortBy,
    searchQuery,
    setSearchQuery,
    filteredProducts: filteredAndSortedProducts
  };
};