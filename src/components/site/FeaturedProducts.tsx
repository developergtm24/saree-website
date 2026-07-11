import { ArrowRight } from 'lucide-react';
import ProductCard, { type Product } from './ProductCard';

import img1 from '../../images/img1.webp';
import img1sec from '../../images/img1sec.webp';
import img2 from '../../images/img2.webp';
import img2sec from '../../images/img2sec.webp';
import img3 from '../../images/img3.webp';
import img3sec from '../../images/img3sec.webp';
import img4 from '../../images/img4.webp';
import img4sec from '../../images/img4sec.webp';
import img5 from '../../images/img5.webp';
import img5sec from '../../images/img5sec.webp';
import img6 from '../../images/img6.webp';
import img6sec from '../../images/img6sec.webp';

export default function TrendingWeaves() {

const products: Product[] = [
  {
    id: '1',
    name: 'Crimson Zari Banarasi Silk',
    fabric: 'Banarasi Silk',
    price: 2385000,
    oldPrice: 3095000,
    discount: 26,
    rating: 5,
    reviews: 124,
    img: img1,
    imgHover: img1sec,
  },
  {
    id: '2',
    name: 'Royal Purple Kanjivaram',
    fabric: 'Kanjivaram',
    price: 2490000,
    rating: 4.8,
    reviews: 65,
    img: img2,
    imgHover: img2sec,
  },
  {
    id: '2',
    name: 'Royal Purple Kanjivaram',
    fabric: 'Kanjivaram',
    price: 2490000,
    rating: 4.8,
    reviews: 65,
    img: img3,
    imgHover: img3sec,
  },
  {
    id: '2',
    name: 'Royal Purple Kanjivaram',
    fabric: 'Kanjivaram',
    price: 2490000,
    rating: 4.8,
    reviews: 65,
    img: img4,
    imgHover: img4sec,
  },
  {
    id: '2',
    name: 'Royal Purple Kanjivaram',
    fabric: 'Kanjivaram',
    price: 2490000,
    rating: 4.8,
    reviews: 65,
    img: img5,
    imgHover: img5sec,
  },
  {
    id: '2',
    name: 'Royal Purple Kanjivaram',
    fabric: 'Kanjivaram',
    price: 2490000,
    rating: 4.8,
    reviews: 65,
    img: img6,
    imgHover: img6sec,
  },

  // baaki products...
];


  return (
    <section className="py-16 md:py-24 bg-blush">
      <div className="container-luxe">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="eyebrow-label mb-2">Trending This Season</p>
            <h2 className="text-4xl md:text-5xl font-medium text-foreground">
              Coveted Weaves
            </h2>
          </div>
          <a
            href="#collection"
            className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-secondary transition-colors group"
          >
            View Collection
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
