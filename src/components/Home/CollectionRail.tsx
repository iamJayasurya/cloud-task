"use client";

import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import styles from "./CollectionRail.module.css";

type ProductCategory = "Hoodies" | "T-Shirts" | "Shirts" | "Polos" | "Jackets";
type FilterCategory = "All" | ProductCategory;

type Product = {
  id: string;
  name: string;
  category: ProductCategory;
  fabric: string;
  fit: string;
  price: string;
  originalPrice?: string;
  image: string;
  previewImage: string;
  imageAlt: string;
};

const products: Product[] = [
  {
    id: "forest-fleece",
    name: "Forest Fleece Pullover Hoodie",
    category: "Hoodies",
    fabric: "420 GSM",
    fit: "Relaxed fit",
    price: "₹1,699",
    originalPrice: "₹2,299",
    image: "/images/shirt1.png",
    previewImage: "/images/pick1.png",
    imageAlt: "Forest green fleece pullover hoodie",
  },
  {
    id: "espresso-zip",
    name: "Espresso Heavy Zip Hoodie",
    category: "Hoodies",
    fabric: "420 GSM",
    fit: "Relaxed fit",
    price: "₹1,899",
    image: "/images/rail-02-blue-hoodie.png",
    previewImage: "/images/rail-02-blue-hoodie.png",
    imageAlt: "Heavyweight steel blue hoodie",
  },
  {
    id: "navy-ringer",
    name: "Navy Trim Ringer T-Shirt",
    category: "T-Shirts",
    fabric: "220 GSM",
    fit: "Regular fit",
    price: "₹699",
    image: "/images/shirt2.png",
    previewImage: "/images/shirt2.png",
    imageAlt: "Dark brown ringer t-shirt",
  },
  {
    id: "midnight-tee",
    name: "Midnight Heavyweight T-Shirt",
    category: "T-Shirts",
    fabric: "260 GSM",
    fit: "Boxy fit",
    price: "₹599",
    image: "/images/shirt3.png",
    previewImage: "/images/shirt3.png",
    imageAlt: "Deep navy heavyweight graphic t-shirt",
  },
  {
    id: "utility-shirt",
    name: "Charcoal Espresso Utility Shirt",
    category: "Shirts",
    fabric: "300 GSM",
    fit: "Relaxed fit",
    price: "₹1,499",
    image: "/images/shirt4.png",
    previewImage: "/images/shirt4.png",
    imageAlt: "Olive and white gradient utility shirt",
  },
  {
    id: "amber-polo",
    name: "Amber Suede Evening Polo",
    category: "Polos",
    fabric: "Mercerised pique",
    fit: "Regular fit",
    price: "₹2,199",
    image: "/images/shirt5.png",
    previewImage: "/images/shirt5.png",
    imageAlt: "Red, white, and black striped polo tee",
  },
  {
    id: "coast-polo",
    name: "Colorblock Coast Polo",
    category: "Polos",
    fabric: "220 GSM",
    fit: "Regular fit",
    price: "₹1,199",
    image: "/images/rail-07-black-tee.png",
    previewImage: "/images/rail-07-black-tee.png",
    imageAlt: "Black graphic coast tee",
  },
  {
    id: "alpine-fleece",
    name: "Alpine Half-Zip Fleece",
    category: "Hoodies",
    fabric: "380 GSM",
    fit: "Regular fit",
    price: "₹2,199",
    image: "/images/rail-08-stone-hoodie.png",
    previewImage: "/images/rail-08-stone-hoodie.png",
    imageAlt: "Stone oatmeal heavyweight hoodie",
  },
  {
    id: "oxford-shirt",
    name: "Indigo Oxford Shirt",
    category: "Shirts",
    fabric: "Cotton Oxford",
    fit: "Regular fit",
    price: "₹1,299",
    image: "/images/rail-09-indigo-shirt.png",
    previewImage: "/images/rail-09-indigo-shirt.png",
    imageAlt: "Indigo and white oxford shirt",
  },
  {
    id: "expedition-jacket",
    name: "Expedition Fleece Jacket",
    category: "Jackets",
    fabric: "420 GSM",
    fit: "Relaxed fit",
    price: "₹2,499",
    image: "/images/rail-10-espresso-jacket.png",
    previewImage: "/images/rail-10-espresso-jacket.png",
    imageAlt: "Espresso brown fleece jacket",
  },
];

const categoryOrder: ProductCategory[] = [
  "Hoodies",
  "T-Shirts",
  "Shirts",
  "Polos",
  "Jackets",
];

export default function CollectionRail() {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>("All");
  const [selectedId, setSelectedId] = useState(products[0].id);
  const [addedToBag, setAddedToBag] = useState(false);

  const visibleProducts =
    activeFilter === "All"
      ? products
      : products.filter((product) => product.category === activeFilter);

  const selectedProduct =
    visibleProducts.find((product) => product.id === selectedId) ??
    visibleProducts[0];

  function selectFilter(category: FilterCategory) {
    const firstProduct =
      category === "All"
        ? products[0]
        : products.find((product) => product.category === category);
    if (!firstProduct) return;

    setActiveFilter(category);
    setSelectedId(firstProduct.id);
    setAddedToBag(false);
  }

  function selectProduct(id: string) {
    setSelectedId(id);
    setAddedToBag(false);
  }

  return (
    <section className={styles.section} aria-labelledby="collection-title">
      <div className={styles.container}>
        {/* Header + Filter Pills */}
        <header className={styles.header}>
          <div>
            <p className={styles.eyebrow}>
              Explore the collection · {products.length} pieces
            </p>
            <h2 className={styles.title} id="collection-title">
              Every piece, on the rail.
            </h2>
          </div>

          <div
            className={styles.filters}
            role="group"
            aria-label="Filter by category"
          >
            <button
              type="button"
              className={`${styles.filterButton} ${
                activeFilter === "All" ? styles.activeFilter : ""
              }`}
              onClick={() => selectFilter("All")}
              aria-pressed={activeFilter === "All"}
            >
              All <span>({products.length})</span>
            </button>

            {categoryOrder.map((category) => {
              const count = products.filter(
                (product) => product.category === category
              ).length;
              const isActive = activeFilter === category;

              return (
                <button
                  type="button"
                  key={category}
                  className={`${styles.filterButton} ${
                    isActive ? styles.activeFilter : ""
                  }`}
                  onClick={() => selectFilter(category)}
                  aria-pressed={isActive}
                >
                  {category} <span>({count})</span>
                </button>
              );
            })}
          </div>
        </header>

        {/* Metallic Clothing Rail + Responsive Swiper */}
        <div className={styles.railArea}>
          {/* Chrome rod with slate end caps */}
          <div className={styles.chromeRod} aria-hidden="true">
            <span className={styles.rodCapLeft} />
            <span className={styles.rodBar} />
            <span className={styles.rodCapRight} />
          </div>

          {/* Swiper navigation buttons */}
          <button
            type="button"
            className={`${styles.navButton} ${styles.navPrev} rail-swiper-prev`}
            aria-label="Scroll rail left"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>

          <button
            type="button"
            className={`${styles.navButton} ${styles.navNext} rail-swiper-next`}
            aria-label="Scroll rail right"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>

          <div className={styles.swiperFrame}>
            <Swiper
              key={activeFilter}
              modules={[Navigation]}
              navigation={{
                prevEl: ".rail-swiper-prev",
                nextEl: ".rail-swiper-next",
              }}
              spaceBetween={8}
              slidesPerView={2.15}
              watchOverflow
              breakpoints={{
                481: {
                  slidesPerView: 3.3,
                  spaceBetween: 10,
                },
                769: {
                  slidesPerView: 4.5,
                  spaceBetween: 12,
                },
                1024: {
                  slidesPerView: 5.4,
                  spaceBetween: 10,
                },
                1280: {
                  slidesPerView: 6.22,
                  spaceBetween: 8,
                },
              }}
              className={styles.swiper}
            >
              {visibleProducts.map((product) => {
                const isSelected = selectedProduct.id === product.id;

                return (
                  <SwiperSlide key={product.id} className={styles.slide}>
                    <button
                      type="button"
                      className={`${styles.product} ${
                        isSelected ? styles.selectedProduct : ""
                      }`}
                      onClick={() => selectProduct(product.id)}
                      aria-pressed={isSelected}
                      aria-label={`${product.name}, ${product.price}`}
                    >
                      <span className={styles.imageFrame}>
                        <img
                          src={product.image}
                          alt={product.imageAlt}
                          draggable={false}
                          className={`${styles.productImage} ${
                            product.image.includes("/shirt") ? styles.shirtAsset : ""
                          }`}
                        />
                      </span>
                      <span className={styles.productName}>{product.name}</span>
                      <span className={styles.productPrice}>{product.price}</span>
                    </button>
                  </SwiperSlide>
                );
              })}
            </Swiper>
          </div>
        </div>

        {/* Bottom Selected Product Bar */}
        <div className={styles.selectedBar}>
          <div className={styles.selectedProductInfo}>
            <div className={styles.selectedImage}>
              <img
                src={selectedProduct.previewImage}
                alt={selectedProduct.imageAlt}
                className={styles.selectedProductImage}
              />
            </div>

            <div className={styles.selectedCopy}>
              <p className={styles.selectedMeta}>
                {selectedProduct.category} · {selectedProduct.fabric} ·{" "}
                {selectedProduct.fit}
              </p>
              <h3 className={styles.selectedName}>{selectedProduct.name}</h3>
              <p className={styles.selectedPrice}>
                <span>{selectedProduct.price}</span>
                {selectedProduct.originalPrice && (
                  <del>{selectedProduct.originalPrice}</del>
                )}
              </p>
            </div>
          </div>

          <button
            type="button"
            className={styles.liftButton}
            onClick={() => setAddedToBag(true)}
          >
            {addedToBag ? "Added to bag" : "Lift off rack"}
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14m-6-6 6 6-6 6" />
            </svg>
          </button>

          <span className={styles.liveMessage} aria-live="polite">
            {addedToBag ? `${selectedProduct.name} added to bag` : ""}
          </span>
        </div>
      </div>
    </section>
  );
}
