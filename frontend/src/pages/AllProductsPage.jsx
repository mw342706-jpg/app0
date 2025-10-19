import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { mockProducts } from '../data/mockProducts';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Checkbox } from '../components/ui/checkbox';
import { Label } from '../components/ui/label';

const AllProductsPage = () => {
  const [searchParams] = useSearchParams();
  const [filteredProducts, setFilteredProducts] = useState(mockProducts);
  const [sortBy, setSortBy] = useState('featured');
  const [filters, setFilters] = useState({
    category: searchParams.get('category') || 'all',
    priceRange: 'all',
    onSale: false,
  });

  useEffect(() => {
    const searchQuery = searchParams.get('search');
    const category = searchParams.get('category');
    
    let products = [...mockProducts];

    // Apply search filter
    if (searchQuery) {
      products = products.filter(p =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Apply category filter
    if (category && category !== 'all') {
      products = products.filter(p => p.category === category);
    } else if (filters.category !== 'all') {
      products = products.filter(p => p.category === filters.category);
    }

    // Apply sale filter
    if (filters.onSale) {
      products = products.filter(p => p.originalPrice !== null);
    }

    // Apply price range filter
    if (filters.priceRange !== 'all') {
      const [min, max] = filters.priceRange.split('-').map(Number);
      products = products.filter(p => p.price >= min && (max ? p.price <= max : true));
    }

    // Apply sorting
    switch (sortBy) {
      case 'price-low':
        products.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        products.sort((a, b) => b.price - a.price);
        break;
      case 'name':
        products.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        break;
    }

    setFilteredProducts(products);
  }, [searchParams, filters, sortBy]);

  const handleCategoryChange = (category) => {
    setFilters(prev => ({ ...prev, category }));
  };

  return (
    <div className="min-h-screen pt-20 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-serif mb-8">All Products</h1>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <aside className="lg:w-64 space-y-6">
            <div>
              <h3 className="font-semibold mb-3">Category</h3>
              <div className="space-y-2">
                {['all', 'women', 'men'].map((cat) => (
                  <div key={cat} className="flex items-center space-x-2">
                    <Checkbox
                      id={cat}
                      checked={filters.category === cat}
                      onCheckedChange={() => handleCategoryChange(cat)}
                    />
                    <Label htmlFor={cat} className="capitalize cursor-pointer">
                      {cat === 'all' ? 'All Products' : cat}
                    </Label>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-3">Price Range</h3>
              <div className="space-y-2">
                {[
                  { label: 'All Prices', value: 'all' },
                  { label: 'Under $100', value: '0-100' },
                  { label: '$100 - $200', value: '100-200' },
                  { label: '$200 - $500', value: '200-500' },
                  { label: 'Over $500', value: '500-99999' },
                ].map((range) => (
                  <div key={range.value} className="flex items-center space-x-2">
                    <Checkbox
                      id={range.value}
                      checked={filters.priceRange === range.value}
                      onCheckedChange={() => setFilters(prev => ({ ...prev, priceRange: range.value }))}
                    />
                    <Label htmlFor={range.value} className="cursor-pointer">
                      {range.label}
                    </Label>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="onSale"
                  checked={filters.onSale}
                  onCheckedChange={(checked) => setFilters(prev => ({ ...prev, onSale: checked }))}
                />
                <Label htmlFor="onSale" className="cursor-pointer">
                  On Sale Only
                </Label>
              </div>
            </div>
          </aside>

          {/* Products Grid */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-6">
              <p className="text-gray-600">
                {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'}
              </p>
              
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="featured">Featured</SelectItem>
                  <SelectItem value="price-low">Price: Low to High</SelectItem>
                  <SelectItem value="price-high">Price: High to Low</SelectItem>
                  <SelectItem value="name">Name: A to Z</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-gray-500 text-lg">No products found matching your filters.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AllProductsPage;
