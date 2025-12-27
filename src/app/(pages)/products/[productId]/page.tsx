"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import {
  FiShoppingCart,
  FiArrowLeft,
  FiDollarSign,
  FiPackage,
  FiExternalLink,
} from "react-icons/fi";
import Link from "next/link";
import { FaIndianRupeeSign } from "react-icons/fa6";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";

interface Product {
  id: string;
  productId: string;
  title: string;
  description: string;
  longDescription: string;
  price: number;
  mainImage: string | null;
  images: string[];
  createdAt: string;
  updatedAt: string;
}

const ProductPage = () => {
  const params = useParams();
  const productId = params.productId as string;
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [carouselApi, setCarouselApi] = useState<CarouselApi>();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxImage, setLightboxImage] = useState<string>('');

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await fetch(`/api/products/${productId}`);
        if (!response.ok) {
          throw new Error("Product not found");
        }
        const data = await response.json();
        setProduct(data);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to fetch product"
        );
      } finally {
        setLoading(false);
      }
    };

    if (productId) {
      fetchProduct();
    }
  }, [productId]);

  // Carousel state management
  useEffect(() => {
    if (!carouselApi) return;

    carouselApi.on("select", () => {
      setCurrentSlide(carouselApi.selectedScrollSnap());
    });
  }, [carouselApi]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!carouselApi) return;
      
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        carouselApi.scrollPrev();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        carouselApi.scrollNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [carouselApi]);

  // Handle lightbox
  const openLightbox = (imageSrc: string) => {
    setLightboxImage(imageSrc);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    setLightboxImage('');
  };

  // Lightbox keyboard navigation
  useEffect(() => {
    const handleLightboxKeyDown = (e: KeyboardEvent) => {
      if (!lightboxOpen) return;
      
      if (e.key === 'Escape') {
        closeLightbox();
      }
    };

    window.addEventListener('keydown', handleLightboxKeyDown);
    return () => window.removeEventListener('keydown', handleLightboxKeyDown);
  }, [lightboxOpen]);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(price);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-secondary-navy"></div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4 text-secondary-navy">
            Product Not Found
          </h1>
          <p className="text-secondary-navy mb-8">{error}</p>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 px-6 py-3 bg-secondary-navy text-white rounded-lg hover:bg-secondary-navy transition-colors"
          >
            <FiArrowLeft className="w-4 h-4" />
            Back to Products
          </Link>
        </div>
      </div>
    );
  }

  const displayImage =
    product.mainImage ||
    "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80";

  // Create array of all images including mainImage
  const allImages = [
    ...(product.mainImage ? [product.mainImage] : []),
    ...(product.images || [])
  ].filter(Boolean);

  // If no images, use default
  const imagesToShow = allImages.length > 0 ? allImages : [displayImage];

  return (
    <div className="min-h-screen">
      <div className="max-w-4xl mx-auto px-6 py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-secondary-navy hover:text-secondary-navy transition-colors mb-6"
          >
            <FiArrowLeft className="w-4 h-4" />
            Back to Products
          </Link>

          {/* Product Images Carousel */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-12"
          >
            <div className="relative">
              {loading ? (
                // Loading skeleton for carousel
                <div className="relative aspect-video rounded-2xl overflow-hidden bg-gray-200 animate-pulse">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-gray-400 text-lg">Loading images...</div>
                  </div>
                </div>
              ) : (
                <Carousel
                  opts={{
                    align: "start",
                    loop: true,
                  }}
                  className="w-full"
                  setApi={setCarouselApi}
                >
                  <CarouselContent>
                    {imagesToShow.map((image, index) => (
                      <CarouselItem key={index}>
                        <div 
                          className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl hover:shadow-3xl transition-shadow duration-300 cursor-pointer group"
                          onClick={() => openLightbox(image)}
                        >
                          <img
                            src={image}
                            alt={`${product.title} - Image ${index + 1}`}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>
                          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300 flex items-center justify-center">
                            <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white/20 backdrop-blur-sm rounded-full p-3">
                              <FiExternalLink className="w-6 h-6 text-white" />
                            </div>
                          </div>
                          
                          {/* Image counter */}
                          <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm">
                            {index + 1} / {imagesToShow.length}
                          </div>
                        </div>
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                  
                  {/* Navigation buttons - only show if more than 1 image */}
                  {imagesToShow.length > 1 && (
                    <>
                      <CarouselPrevious className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-white/90 backdrop-blur-sm border-none hover:bg-white text-secondary-navy shadow-lg transition-all hover:scale-110" />
                      <CarouselNext className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-white/90 backdrop-blur-sm border-none hover:bg-white text-secondary-navy shadow-lg transition-all hover:scale-110" />
                    </>
                  )}
                </Carousel>
              )}
              
              {/* Thumbnail strip for multiple images */}
              {!loading && imagesToShow.length > 1 && (
                <>
                  <div className="flex gap-2 mt-4 justify-center overflow-x-auto pb-2">
                    {imagesToShow.map((image, index) => (
                      <button
                        key={index}
                        onClick={() => carouselApi?.scrollTo(index)}
                        className={`flex-shrink-0 w-20 h-16 rounded-lg overflow-hidden border-2 transition-all hover:scale-105 ${
                          currentSlide === index
                            ? "border-secondary-navy ring-2 ring-secondary-navy/20"
                            : "border-gray-200 hover:border-secondary-navy/50"
                        }`}
                      >
                        <img
                          src={image}
                          alt={`${product.title} thumbnail ${index + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                  
                  {/* Dots indicator */}
                  <div className="flex justify-center mt-4 space-x-2">
                    {imagesToShow.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => carouselApi?.scrollTo(index)}
                        className={`w-2 h-2 rounded-full transition-all duration-300 ${
                          index === currentSlide
                            ? 'bg-secondary-navy scale-125 shadow-lg'
                            : 'bg-gray-300 hover:bg-gray-400 hover:scale-110'
                        }`}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>
          </motion.div>

          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-8">
            <div className="">
              <h1 className="text-4xl md:text-5xl font-bold text-secondary-navy mb-4">
                {product.title}
              </h1>
              <p className="text-xl text-secondary-navy mb-6">
                {product.description}
              </p>

              <div className="flex items-center gap-4 mb-6">
                <span className="text-sm text-gray-500">
                  Added{" "}
                  {new Date(product.createdAt).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </span>
              </div>
            </div>
            {/* Price and Purchase Section */}
            <div className="lg:w-80">
              <div className=" rounded-2xl py-2 top-6">
                <div className="mb-6">
                  <div className="flex justify-center text-4xl font-bold text-secondary-navy">
                    <FaIndianRupeeSign className="w-8 h-8" />
                    {formatPrice(product.price).replace("$", "")}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
        <div>
          {/* Product Overview */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-12"
          >
            <h2 className="text-2xl font-bold text-secondary-navy mb-4">
              Product Overview
            </h2>
            <div className="text-secondary-navy leading-relaxed whitespace-pre-line">
              {product.longDescription}
            </div>
          </motion.section>

          {/* Features Section */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-12"
          ></motion.section>
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={closeLightbox}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            className="relative max-w-7xl max-h-full w-full h-full flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={lightboxImage}
              alt={`${product?.title} enlarged view`}
              className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
            />
            
            {/* Close button */}
            <button
              onClick={closeLightbox}
              className="absolute top-4 right-4 w-10 h-10 bg-black/50 hover:bg-black/70 backdrop-blur-sm text-white rounded-full flex items-center justify-center transition-colors"
            >
              ✕
            </button>
            
            {/* Click to close hint */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/60 text-sm bg-black/30 backdrop-blur-sm px-3 py-1 rounded-full">
              Click anywhere to close or press ESC
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
};

export default ProductPage;
