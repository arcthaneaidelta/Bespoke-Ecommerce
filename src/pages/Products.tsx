import React, { useState } from 'react';
import { 
  Search, Filter, Plus, Grid, List, 
  MoreHorizontal, Eye, Edit, ChevronRight, X 
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { PRODUCTS } from '../data/mockData';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const Products: React.FC = () => {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", "Hardware", "Software", "Upgrade"];
  
  const filteredProducts = PRODUCTS.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.sku.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "All" || p.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-dark">Product Catalog</h1>
          <p className="text-text-muted mt-1">Manage your inventory and software licenses.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex bg-white border border-border p-1 rounded-lg">
            <button 
              onClick={() => setViewMode('grid')}
              className={cn("p-2 rounded-md transition-all", viewMode === 'grid' ? "bg-primary/10 text-primary shadow-sm" : "text-muted hover:text-dark")}
            >
              <Grid className="w-4 h-4" />
            </button>
            <button 
              onClick={() => setViewMode('list')}
              className={cn("p-2 rounded-md transition-all", viewMode === 'list' ? "bg-primary/10 text-primary shadow-sm" : "text-muted hover:text-dark")}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
          <button 
            onClick={() => setIsDrawerOpen(true)}
            className="btn-primary flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Add Product
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-4 bg-white p-4 rounded-xl border border-border shadow-sm">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
          <input
            type="text"
            placeholder="Search products, SKU..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-background border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
          />
        </div>
        <div className="flex items-center gap-2">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={cn(
                "px-4 py-2 rounded-lg text-sm font-medium transition-all",
                selectedCategory === cat 
                  ? "bg-primary text-white" 
                  : "bg-background text-text-muted hover:bg-border/50"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
        <button className="flex items-center gap-2 px-4 py-2 border border-border rounded-lg text-sm font-medium hover:bg-background transition-all">
          <Filter className="w-4 h-4" />
          Advanced Filters
        </button>
      </div>

      {/* Grid View */}
      <AnimatePresence mode="wait">
        {viewMode === 'grid' ? (
          <motion.div 
            key="grid"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            {filteredProducts.map((product, i) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.02 }}
                whileHover={{ y: -4 }}
                className="card-premium group"
              >
                <div className="relative aspect-video overflow-hidden rounded-t-xl bg-gradient-to-br from-primary/5 to-secondary/5 p-8 flex items-center justify-center">
                  <img src={product.image} alt={product.name} className="w-24 h-24 object-contain group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute top-3 right-3">
                    <span className={cn(
                      "px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider",
                      product.category === 'Hardware' ? 'bg-primary/10 text-primary' :
                      product.category === 'Software' ? 'bg-secondary/10 text-secondary' :
                      'bg-accent/10 text-accent'
                    )}>
                      {product.category}
                    </span>
                  </div>
                  {/* Hover Actions */}
                  <div className="absolute inset-0 bg-dark/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                    <button className="p-3 bg-white text-dark rounded-full hover:bg-primary hover:text-white transition-all transform translate-y-4 group-hover:translate-y-0 duration-300">
                      <Eye className="w-4 h-4" />
                    </button>
                    <button className="p-3 bg-white text-dark rounded-full hover:bg-secondary hover:text-white transition-all transform translate-y-4 group-hover:translate-y-0 duration-300 delay-75">
                      <Edit className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-bold text-dark group-hover:text-primary transition-colors line-clamp-1">{product.name}</h3>
                      <p className="text-xs text-text-muted mt-1">SKU: {product.sku}</p>
                    </div>
                    <p className="font-bold text-lg text-dark">${product.price}</p>
                  </div>
                  <div className="mt-4">
                    <div className="flex items-center justify-between text-xs mb-1.5">
                      <span className="text-text-muted">Stock Level</span>
                      <span className={cn("font-bold", product.stock < 20 ? "text-accent" : "text-secondary")}>{product.stock} units</span>
                    </div>
                    <div className="h-1.5 w-full bg-border rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${product.stock}%` }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className={cn("h-full", product.stock < 20 ? "bg-accent" : "bg-secondary")} 
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <motion.div
            key="list"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="bg-white border border-border rounded-xl overflow-hidden shadow-sm"
          >
            <table className="w-full text-left">
              <thead>
                <tr className="bg-background/50 border-b border-border">
                  <th className="px-6 py-4 text-xs font-bold text-text-muted uppercase tracking-wider">Product</th>
                  <th className="px-6 py-4 text-xs font-bold text-text-muted uppercase tracking-wider">Category</th>
                  <th className="px-6 py-4 text-xs font-bold text-text-muted uppercase tracking-wider">Price</th>
                  <th className="px-6 py-4 text-xs font-bold text-text-muted uppercase tracking-wider">Stock</th>
                  <th className="px-6 py-4 text-xs font-bold text-text-muted uppercase tracking-wider text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredProducts.map((product, i) => (
                  <motion.tr 
                    key={product.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.01 }}
                    className="hover:bg-background/50 transition-colors group"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-background border border-border flex items-center justify-center">
                          <img src={product.image} className="w-6 h-6 object-contain" />
                        </div>
                        <div>
                          <p className="text-sm font-bold text-dark">{product.name}</p>
                          <p className="text-xs text-text-muted">SKU: {product.sku}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={cn(
                        "px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider",
                        product.category === 'Hardware' ? 'bg-primary/10 text-primary' :
                        product.category === 'Software' ? 'bg-secondary/10 text-secondary' :
                        'bg-accent/10 text-accent'
                      )}>
                        {product.category}
                      </span>
                    </td>
                    <td className="px-6 py-4 font-bold text-dark">${product.price}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-24 h-1.5 bg-border rounded-full overflow-hidden">
                          <div className={cn("h-full", product.stock < 20 ? "bg-accent" : "bg-secondary")} style={{ width: `${product.stock}%` }} />
                        </div>
                        <span className="text-xs font-medium text-text-muted">{product.stock}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="p-2 text-muted hover:text-primary transition-colors">
                        <Edit className="w-4 h-4" />
                      </button>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Add Product Drawer */}
      <AnimatePresence>
        {isDrawerOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsDrawerOpen(false)}
              className="fixed inset-0 bg-dark/20 backdrop-blur-sm z-[60]"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-full max-w-md bg-white shadow-2xl z-[70] p-8"
            >
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-bold text-dark">Add New Product</h2>
                <button onClick={() => setIsDrawerOpen(false)} className="p-2 hover:bg-background rounded-lg transition-colors">
                  <X className="w-6 h-6 text-muted" />
                </button>
              </div>
              <form className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-dark">Product Name</label>
                  <input type="text" className="input-premium" placeholder="e.g. Nexus Server Pro" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-dark">SKU</label>
                    <input type="text" className="input-premium" placeholder="NX-0000" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-dark">Category</label>
                    <select className="input-premium bg-white">
                      <option>Hardware</option>
                      <option>Software</option>
                      <option>Upgrade</option>
                    </select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-dark">Base Price</label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted">$</span>
                      <input type="number" className="input-premium pl-8" placeholder="0.00" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-dark">Initial Stock</label>
                    <input type="number" className="input-premium" placeholder="0" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-dark">Description</label>
                  <textarea className="input-premium min-h-[100px] resize-none" placeholder="Product details..."></textarea>
                </div>
                <div className="pt-4 flex gap-3">
                  <button type="button" onClick={() => setIsDrawerOpen(false)} className="flex-1 px-4 py-2 border border-border rounded-lg font-semibold text-dark hover:bg-background transition-all">
                    Cancel
                  </button>
                  <button type="submit" className="flex-1 btn-primary">
                    Save Product
                  </button>
                </div>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Products;
