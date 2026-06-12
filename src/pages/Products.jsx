import { useState, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search, Filter } from 'lucide-react'
import { AnimatePresence } from 'framer-motion'
import SEO from '../components/SEO'
import PageHero from '../components/PageHero'
import AnimatedSection from '../components/AnimatedSection'
import ProductCard from '../components/ProductCard'
import ProductModal from '../components/ProductModal'
import { products, categories } from '../data/products'

export default function Products() {
  const [searchParams] = useSearchParams()
  const initialCategory = searchParams.get('category') || 'all'

  const [search, setSearch] = useState('')
  const [category, setCategory] = useState(initialCategory)
  const [selectedProduct, setSelectedProduct] = useState(null)

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchesCategory = category === 'all' || p.category === category
      const matchesSearch =
        !search ||
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.therapeutic.toLowerCase().includes(search.toLowerCase()) ||
        p.description.toLowerCase().includes(search.toLowerCase())
      return matchesCategory && matchesSearch
    })
  }, [search, category])

  return (
    <>
      <SEO title="Products" description="Browse our comprehensive range of pharmaceutical products including tablets, capsules, syrups, injectables, and nutraceuticals." path="/products" />

      <PageHero
        label="Products"
        title="Our Product Portfolio"
        subtitle="High-quality pharmaceutical formulations across multiple therapeutic categories."
        image="/images/vectors/product-capsule.svg"
      />

      <AnimatedSection className="section-padding">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-4 mb-10">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search products by name, category, or therapeutic area..."
                className="w-full pl-12 pr-4 py-3.5 rounded-xl border border-slate-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none transition-all"
              />
            </div>
            <div className="flex items-center gap-2 overflow-x-auto pb-2 lg:pb-0">
              <Filter className="text-slate-400 shrink-0 hidden sm:block" size={20} />
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setCategory(cat.id)}
                  className={`px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
                    category === cat.id
                      ? 'bg-brand-600 text-white shadow-lg shadow-brand-600/25'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          <p className="text-sm text-slate-500 mb-6">
            Showing {filtered.length} of {products.length} products
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            <AnimatePresence mode="popLayout">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} onView={setSelectedProduct} />
              ))}
            </AnimatePresence>
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-16">
              <p className="text-slate-500 text-lg">No products found matching your criteria.</p>
              <button
                onClick={() => { setSearch(''); setCategory('all') }}
                className="btn-outline mt-4"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </AnimatedSection>

      <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
    </>
  )
}
