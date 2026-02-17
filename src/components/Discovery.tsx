import React, { useState, useMemo } from 'react';
import { Search, Filter, Heart, ShoppingBag, Star, X } from 'lucide-react';
import { products, categories, filters, starterKit } from '../data/products';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { Product } from '../context/CartContext';

export function Discovery() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedFilters, setSelectedFilters] = useState<string[]>([]);
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      // Search filter
      if (searchQuery && !product.name.toLowerCase().includes(searchQuery.toLowerCase())) {
        return false;
      }
      // Category filter
      if (selectedCategory !== 'All' && product.category !== selectedCategory) {
        return false;
      }
      // Special filters
      if (selectedFilters.includes('rare') && !product.isRare) return false;
      if (selectedFilters.includes('petSafe') && !product.isPetSafe) return false;
      if (selectedFilters.includes('airPurifying') && !product.isAirPurifying) return false;
      if (selectedFilters.includes('lowLight') && product.lightRequirement !== 'low') return false;
      if (selectedFilters.includes('easyCare') && product.difficulty !== 'easy') return false;
      return true;
    });
  }, [searchQuery, selectedCategory, selectedFilters]);

  const toggleFilter = (filterId: string) => {
    setSelectedFilters(prev =>
      prev.includes(filterId)
        ? prev.filter(f => f !== filterId)
        : [...prev, filterId]
    );
  };

  return (
    <section id="discovery" className="py-24 bg-soft-bone">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-1 rounded-full bg-cosmic-green/10 text-cosmic-green text-sm font-medium mb-4">
              Curated Collection
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-semibold text-cosmic-green mb-6">
              Find Your
              <span className="text-cosmic-green-light"> Perfect Plant</span>
            </h2>
          </div>

          {/* Search Bar */}
          <div className="relative max-w-xl mx-auto mb-8">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-cosmic-green/50" />
            <input
              type="text"
              placeholder="Search for plants..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-12 py-4 bg-white rounded-3xl border border-cosmic-green/10 shadow-organic-sm focus:outline-none focus:ring-2 focus:ring-cosmic-green/20 text-cosmic-green placeholder:text-cosmic-green/50"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-cosmic-green/50 hover:text-cosmic-green"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>

          {/* Category Pills */}
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-cosmic-green text-soft-bone shadow-organic-sm'
                    : 'bg-white text-cosmic-green/70 hover:bg-cosmic-green/10'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {filters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => toggleFilter(filter.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 flex items-center gap-2 ${
                  selectedFilters.includes(filter.id)
                    ? 'bg-gold text-cosmic-green'
                    : 'bg-white text-cosmic-green/70 hover:bg-cosmic-green/10'
                }`}
              >
                <span>{filter.icon}</span>
                {filter.label}
              </button>
            ))}
          </div>

          {/* Products Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                index={index}
                onAddToCart={addToCart}
                onToggleWishlist={toggleWishlist}
                isInWishlist={isInWishlist(product.id)}
              />
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-16">
              <p className="text-cosmic-green/60 text-lg">
                No plants found matching your criteria. Try adjusting your filters.
              </p>
            </div>
          )}

          {/* Starter Kit Offer */}
          <div className="mt-20">
            <div className="bg-cosmic-green rounded-3xl p-8 md:p-12 shadow-organic">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div className="order-2 md:order-1">
                  <div className="inline-block px-4 py-1 rounded-full bg-gold/20 text-gold text-sm font-medium mb-4">
                    Best Value
                  </div>
                  <h3 className="text-3xl md:text-4xl font-serif font-semibold text-soft-bone mb-4">
                    {starterKit.name}
                  </h3>
                  <p className="text-soft-bone/70 mb-6">
                    {starterKit.description}
                  </p>
                  <ul className="space-y-2 mb-8">
                    {starterKit.items.map((item, i) => (
                      <li key={i} className="flex items-center gap-2 text-soft-bone/80">
                        <span className="w-1.5 h-1.5 bg-gold rounded-full" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="flex items-center gap-4">
                    <span className="text-4xl font-serif font-bold text-soft-bone">
                      ${starterKit.price}
                    </span>
                    <span className="text-xl text-soft-bone/50 line-through">
                      ${starterKit.originalPrice}
                    </span>
                    <span className="px-3 py-1 bg-gold text-cosmic-green rounded-full text-sm font-bold">
                      Save ${starterKit.originalPrice - starterKit.price}
                    </span>
                  </div>
                </div>
                <div className="order-1 md:order-2">
                  <div className="relative rounded-3xl overflow-hidden">
                    <img
                      src={starterKit.image}
                      alt={starterKit.name}
                      className="w-full h-80 object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-cosmic-green/60 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <button
                        onClick={() => addToCart({
                          id: 'starter-kit',
                          name: starterKit.name,
                          price: starterKit.price,
                          image: starterKit.image,
                          category: 'Kit',
                          description: starterKit.description,
                          isRare: false,
                          isPetSafe: false,
                          isAirPurifying: false,
                          lightRequirement: 'medium',
                          difficulty: 'easy',
                          rating: 4.9,
                          reviewCount: 342,
                        })}
                        className="w-full py-3 bg-soft-bone text-cosmic-green rounded-xl font-semibold hover:bg-gold hover:text-cosmic-green transition-colors"
                      >
                        Add Kit to Cart
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Discount Offer */}
          <div className="mt-12 text-center">
            <div className="inline-block px-8 py-6 bg-white rounded-3xl shadow-organic-sm">
              <p className="text-lg text-cosmic-green mb-2">
                New here? Get <span className="font-bold text-gold">10% OFF</span> your first order
              </p>
              <p className="text-sm text-cosmic-green/60">
                Use code: <span className="font-mono font-bold">WELCOME10</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

interface ProductCardProps {
  product: Product;
  index: number;
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (product: Product) => void;
  isInWishlist: boolean;
}

function ProductCard({ product, index, onAddToCart, onToggleWishlist, isInWishlist }: ProductCardProps) {
  return (
    <div
      className="group bg-white rounded-3xl overflow-hidden shadow-organic-sm hover:shadow-organic transition-all duration-500"
      style={{ animationDelay: `${index * 0.05}s` }}
    >
      {/* Image */}
      <div className="relative h-64 overflow-hidden img-hover">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
        />
        {/* Badges */}
        <div className="absolute top-3 left-3 flex gap-2">
          {product.isRare && (
            <span className="px-3 py-1 bg-gold text-cosmic-green text-xs font-bold rounded-full">
              Rare
            </span>
          )}
          {product.isPetSafe && (
            <span className="px-3 py-1 bg-soft-bone text-cosmic-green text-xs font-bold rounded-full">
              Pet Safe
            </span>
          )}
        </div>
        {/* Wishlist Button */}
        <button
          onClick={(e) => {
            e.preventDefault();
            onToggleWishlist(product);
          }}
          className="absolute top-3 right-3 p-2 bg-white/90 rounded-full shadow-md hover:bg-soft-bone transition-colors"
        >
          <Heart
            className={`w-5 h-5 ${isInWishlist ? 'fill-gold text-gold' : 'text-cosmic-green'}`}
          />
        </button>
        {/* Quick Add Overlay */}
        <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <button
            onClick={(e) => {
              e.preventDefault();
              onAddToCart(product);
            }}
            className="w-full py-3 bg-cosmic-green text-soft-bone rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-cosmic-green-light transition-colors"
          >
            <ShoppingBag className="w-5 h-5" />
            Add to Cart
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex items-center gap-1 mb-2">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'fill-gold text-gold' : 'text-cosmic-green/20'}`}
            />
          ))}
          <span className="text-sm text-cosmic-green/60 ml-1">
            ({product.reviewCount})
          </span>
        </div>
        <h3 className="font-serif font-semibold text-cosmic-green mb-2 line-clamp-1">
          {product.name}
        </h3>
        <p className="text-sm text-cosmic-green/60 mb-3 line-clamp-2">
          {product.description}
        </p>
        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-cosmic-green">
            ${product.price}
          </span>
          <div className="flex gap-2">
            <span className={`text-xs px-2 py-1 rounded-full ${
              product.lightRequirement === 'low' ? 'bg-cosmic-green/10 text-cosmic-green' :
              product.lightRequirement === 'medium' ? 'bg-gold/20 text-gold' :
              'bg-cosmic-green/10 text-cosmic-green-light'
            }`}>
              {product.lightRequirement} light
            </span>
            <span className={`text-xs px-2 py-1 rounded-full ${
              product.difficulty === 'easy' ? 'bg-green-100 text-green-700' :
              product.difficulty === 'medium' ? 'bg-yellow-100 text-yellow-700' :
              'bg-red-100 text-red-700'
            }`}>
              {product.difficulty}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
