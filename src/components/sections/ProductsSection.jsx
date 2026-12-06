import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Smartphone,
  Zap,
  Check,
  ArrowUpRight,
  ArrowRight,
  Search,
  X,
} from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import { products, productCategories } from '../../data/siteData';
import './ProductsSection.css';

function getFeaturedByCategory(allProducts) {
  const seen = new Set();
  return allProducts.filter((item) => {
    if (seen.has(item.category)) return false;
    seen.add(item.category);
    return true;
  });
}

function ProductsSection({ preview = false }) {
  const [searchParams] = useSearchParams();
  const categoryParam = searchParams.get('category');

  const [selectedCategory, setSelectedCategory] = useState(
    categoryParam && productCategories.includes(categoryParam) ? categoryParam : 'All'
  );
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (categoryParam && productCategories.includes(categoryParam)) {
      setSelectedCategory(categoryParam);
    }
  }, [categoryParam]);

  const categoryCounts = productCategories.reduce((acc, cat) => {
    acc[cat] = cat === 'All' ? products.length : products.filter((p) => p.category === cat).length;
    return acc;
  }, {});

  const normalizedQuery = searchQuery.trim().toLowerCase();

  let visibleProducts;
  if (preview) {
    visibleProducts = getFeaturedByCategory(products);
  } else {
    let filteredProducts =
      selectedCategory === 'All'
        ? products
        : products.filter((item) => item.category === selectedCategory);

    if (normalizedQuery) {
      filteredProducts = filteredProducts.filter(
        (item) =>
          item.name.toLowerCase().includes(normalizedQuery) ||
          item.category.toLowerCase().includes(normalizedQuery) ||
          item.powerSpec.toLowerCase().includes(normalizedQuery) ||
          item.description.toLowerCase().includes(normalizedQuery) ||
          item.specs.some((spec) => spec.toLowerCase().includes(normalizedQuery))
      );
    }
    visibleProducts = filteredProducts;
  }

  return (
    <section className="section">
      <div className="container">
        <SectionHeading
          eyebrow="Product Portfolio"
          title={
            preview
              ? 'Featured Brands & Power Hardware'
              : 'Apple iPhone, Samsung, Google Pixel & Power Gadgets'
          }
          subtitle={
            preview
              ? 'Explore our four core wholesale lines—open the full catalog to browse every model, storage tier, and regional specification.'
              : 'Factory-unlocked flagship smartphones and certified GaN power hardware—ready for bulk wholesale allocation and fast 1–3 day international export.'
          }
        />

        {!preview && (
          <div className="products-controls">
            <div className="products-filter" role="tablist" aria-label="Product brands and categories">
              {productCategories.map((category) => (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={selectedCategory === category}
                  onClick={() => setSelectedCategory(category)}
                  className={`products-filter__btn ${
                    selectedCategory === category ? 'products-filter__btn--active' : ''
                  }`}
                >
                  <span>{category}</span>
                  <span className="products-filter__count">{categoryCounts[category]}</span>
                </button>
              ))}
            </div>

            <div className="products-search">
              <Search size={16} className="products-search__icon" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search models (e.g. iPhone 16 Pro, Galaxy S25, Pixel 9, GaN)..."
                aria-label="Search products"
              />
              {searchQuery && (
                <button
                  type="button"
                  className="products-search__clear"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                >
                  <X size={15} />
                </button>
              )}
            </div>
          </div>
        )}

        {visibleProducts.length === 0 ? (
          <div className="products-empty">
            <p>No matching products found for &ldquo;{searchQuery}&rdquo;.</p>
            <button
              type="button"
              className="btn btn--secondary btn--sm"
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className={`grid ${preview ? 'grid-4' : 'grid-3'}`}>
            {visibleProducts.map((product) => {
              const Icon = product.category === 'Power Gadgets' ? Zap : Smartphone;
              return (
                <article key={product.id} className="product-card">
                  <div className="product-card__media">
                    {product.image ? (
                      <img
                        src={product.image}
                        alt={product.name}
                        className="product-card__img"
                      />
                    ) : (
                      <div className="product-card__media-placeholder">
                        <div className="product-card__icon">
                          <Icon size={28} />
                        </div>
                        <span className="product-card__placeholder-spec">{product.powerSpec}</span>
                      </div>
                    )}
                    <span className="product-card__badge">
                      {preview ? `${categoryCounts[product.category]} Models` : product.badge}
                    </span>
                  </div>

                  <div className="product-card__body">
                    <div className="product-card__category">{product.category}</div>
                    <h3 className="product-card__title">{product.name}</h3>
                    <div className="product-card__spec">{product.powerSpec}</div>
                    <p className="product-card__desc">{product.description}</p>

                    {!preview && (
                      <ul className="product-card__features">
                        {product.specs.map((spec) => (
                          <li key={spec}>
                            <Check size={15} />
                            <span>{spec}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    <div className="product-card__footer">
                      {preview ? (
                        <Link
                          to={`/products?category=${encodeURIComponent(product.category)}`}
                          className="product-card__cta"
                        >
                          View All {product.category} <ArrowRight size={15} />
                        </Link>
                      ) : (
                        <>
                          <span className="product-card__moq">{product.moq}</span>
                          <Link
                            to={`/contact?product=${encodeURIComponent(product.name)}`}
                            className="product-card__cta"
                          >
                            Inquire <ArrowUpRight size={16} />
                          </Link>
                        </>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {preview && (
          <div className="products-more">
            <Link to="/products" className="btn btn--primary">
              Explore Full Catalog ({products.length} Products) <ArrowRight size={17} />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}

export default ProductsSection;
