"use client";
import React, { useState, useEffect } from "react";
import ProductsPageCard from "@/components/ui/non-shadcn/productsPageCard";
import { motion, AnimatePresence } from "framer-motion";
import { PiShoppingBag } from "react-icons/pi";
import Badge from "@/components/ui/non-shadcn/Badge";
import { easeInOut } from "framer-motion";

interface ProductWithDisplay {
  id: string;
  productId: string;
  title: string;
  description: string;
  longDescription: string;
  price: number;
  mainImage: string | null;
  images: string | null;
  createdAt: string;
  updatedAt: string;
  imageSrc: string;
  date: string;
}

const cardShadow =
  "rgba(0,0,0,0.08) 0px 0.706592px 0.706592px -0.666667px, rgba(0,0,0,0.08) 0px 1.80656px 1.80656px -1.33333px, rgba(0,0,0,0.07) 0px 3.62176px 3.62176px -2px, rgba(0,0,0,0.07) 0px 6.8656px 6.8656px -2.66667px, rgba(0,0,0,0.05) 0px 13.6468px 13.6468px -3.33333px, rgba(0,0,0,0.02) 0px 30px 30px -4px, rgb(255,255,255) 0px 3px 1px 0px inset";

// Default placeholder images for products
const getDefaultImage = () => {
  return "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80";
};

const tabs = ["All Products", "Featured", "New"] as const;

// Animation variants
const fadeUpVariant = {
  hidden: { opacity: 0, y: 100 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.15,
      duration: 1,
      ease: easeInOut,
    },
  }),
};

const headerContainerVariant = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1,
      duration: 0.8,
      ease: easeInOut,
    },
  },
};

const cardListVariant = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.3,
      duration: 0.6,
      ease: easeInOut,
    },
  },
  exit: {
    opacity: 0,
    transition: {
      staggerChildren: 0.1,
      staggerDirection: -1,
      duration: 0.4,
      ease: easeInOut,
    },
  },
};

const cardItemVariant = {
  hidden: {
    opacity: 0,
    y: 60,
    scale: 0.95,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.7,
      ease: easeInOut,
    },
  },
  exit: {
    opacity: 0,
    y: 40,
    scale: 0.95,
    transition: {
      duration: 0.5,
      ease: easeInOut,
    },
  },
};

const tabVariant = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.7,
      ease: easeInOut,
    },
  }),
};

const dividerVariant = {
  hidden: { opacity: 0, scaleX: 0 },
  visible: {
    opacity: 1,
    scaleX: 1,
    transition: {
      duration: 1,
      ease: easeInOut,
    },
  },
};

const ProductsPage = () => {
  const [selectedTab, setSelectedTab] = useState<(typeof tabs)[number]>("All Products");
  const [products, setProducts] = useState<ProductWithDisplay[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch('/api/products');
        if (!response.ok) {
          throw new Error('Failed to fetch products');
        }
        const data = await response.json();
        
        // Transform products to include display properties
        const transformedProducts: ProductWithDisplay[] = data.map((product: any) => ({
          ...product,
          imageSrc: product.mainImage || product.images || getDefaultImage(),
          date: new Date(product.createdAt).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
          }),
        }));
        
        setProducts(transformedProducts);
      } catch (err) {
        console.error('Error fetching products:', err);
        setError(err instanceof Error ? err.message : 'Failed to fetch products');
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const filteredProducts = selectedTab === "All Products" 
    ? products 
    : selectedTab === "Featured"
    ? products.slice(0, Math.ceil(products.length / 2)) // Show first half as featured
    : products.slice(-3); // Show last 3 as new

  if (loading) {
    return (
      <section className="max-w-5xl mx-auto px-4 py-12">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-gray-900 mx-auto"></div>
          <p className="mt-4 text-secondary-navy">Loading products...</p>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="max-w-5xl mx-auto px-4 py-12">
        <div className="text-center">
          <p className="text-red-600 mb-4">Error: {error}</p>
          <button 
            onClick={() => window.location.reload()} 
            className="px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors"
          >
            Retry
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="max-w-5xl mx-auto px-4 py-12">
      <motion.div
        className="text-center mb-8"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
        >
          <Badge
            icon={<PiShoppingBag className="w-5 h-5 text-gray-400" />}
            text="PRODUCTS"
            className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#ededed] rounded-full shadow"
            style={{ marginBottom: 2 }}
          />
        </motion.div>
      </motion.div>

      <motion.div
        className="w-full my-8"
        initial={{ opacity: 0, scaleX: 0 }}
        whileInView={{ opacity: 1, scaleX: 1 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
      >
        <hr
          className="border-t-0 border-b border-dashed border-gray-200"
          style={{ height: 0, borderWidth: 1 }}
        />
      </motion.div>

      {/* Cards */}
      <AnimatePresence mode="wait">
        <motion.div
          key={selectedTab}
          className="space-y-6 space-x-4 md:w-[75%] mx-auto"
          variants={cardListVariant}
          initial="hidden"
          animate="visible"
          exit="exit"
        >
          {filteredProducts.length === 0 ? (
            <motion.div
              className="text-center py-12"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <p className="text-secondary-navy">No products found in this category.</p>
            </motion.div>
          ) : (
            filteredProducts.map((product, idx) => (
              <motion.div
                key={product.id}
                variants={cardItemVariant}
                initial="hidden"
                animate="visible"
                exit="exit"
                transition={{ delay: idx * 0.08 }}
              >
                <ProductsPageCard
                  imageSrc={product.imageSrc}
                  title={product.title}
                  description={product.description}
                  price={product.price}
                  date={product.date}
                  href={`/products/${product.productId}`}
                />
              </motion.div>
            ))
          )}
        </motion.div>
      </AnimatePresence>
    </section>
  );
};

export default ProductsPage;
