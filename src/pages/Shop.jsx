import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { PackageSearch, Search, X } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import MotionReveal from '../components/MotionReveal';
import { categories, productsInCategory, searchProducts } from '../data/products';
import usePageMeta from '../hooks/usePageMeta';

export default function Shop() {
  usePageMeta(
    'Shop the concept range — Kitu Jaba',
    'Browse the demonstration Kitu Jaba catalogue: three publicly identified flavours and two concept sets, with demonstration prices in Kenyan shillings.',
  );

  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') ?? 'all';
  const [category, setCategory] = useState(
    categories.some((c) => c.id === initialCategory) ? initialCategory : 'all',
  );
  const [query, setQuery] = useState('');

  const results = useMemo(
    () => searchProducts(query, productsInCategory(category)),
    [query, category],
  );

  const chooseCategory = (id) => {
    setCategory(id);
    const next = new URLSearchParams(searchParams);
    if (id === 'all') next.delete('category');
    else next.set('category', id);
    setSearchParams(next, { replace: true });
  };

  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Shop</span>
          </nav>
          <p className="eyebrow">Demonstration catalogue</p>
          <h1 className="display display-lg" style={{ maxWidth: '18ch', marginTop: '0.75rem' }}>
            Everything in the concept range.
          </h1>
          <p className="lede" style={{ marginTop: '1rem' }}>
            Three publicly identified flavours and two concept sets, priced in whole Kenyan shillings
            to show the storefront working. Nothing here has been approved for sale by the brand.
          </p>
        </div>
      </section>

      <section className="shop-results" aria-labelledby="shop-results-heading">
        <div className="wrap">
          <h2 id="shop-results-heading" className="visually-hidden">
            Products
          </h2>

          <div className="shop-toolbar">
            <div className="filter-group" role="group" aria-label="Filter by category">
              {categories.map((item) => (
                <button
                  type="button"
                  key={item.id}
                  className="filter-chip"
                  aria-pressed={category === item.id}
                  onClick={() => chooseCategory(item.id)}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="search-field">
              <Search className="search-field__icon" size={16} strokeWidth={2} aria-hidden="true" />
              <label className="visually-hidden" htmlFor="shop-search">
                Search the concept catalogue
              </label>
              <input
                id="shop-search"
                type="search"
                value={query}
                placeholder="Search flavours or references"
                onChange={(event) => setQuery(event.target.value)}
              />
            </div>
          </div>

          <p className="shop-results__count" style={{ marginTop: '1rem' }}>
            {results.length} {results.length === 1 ? 'product' : 'products'} shown
          </p>

          {results.length === 0 ? (
            <MotionReveal>
              <div className="empty-state" style={{ marginTop: '1.5rem' }}>
                <span className="empty-state__icon" aria-hidden="true">
                  <PackageSearch size={26} strokeWidth={1.6} />
                </span>
                <h3 className="display display-sm">No concept product matches that search</h3>
                <p className="micro">
                  Try another flavour name, or clear the search to see all five demonstration entries.
                </p>
                <button
                  type="button"
                  className="btn"
                  onClick={() => {
                    setQuery('');
                    chooseCategory('all');
                  }}
                >
                  <X size={15} strokeWidth={2} aria-hidden="true" />
                  Clear the search
                </button>
              </div>
            </MotionReveal>
          ) : (
            <div className="product-grid" style={{ marginTop: '1.5rem' }}>
              {results.map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
