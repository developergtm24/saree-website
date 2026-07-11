import { ArrowRight } from 'lucide-react';
import ProductCard, { type Product } from './ProductCard';

const newArrivals: Product[] = [
  {
    id: 'n1',
    name: 'Midnight Blue Tussar Silk',
    fabric: 'Tussar Silk',
    price: 32000,
    rating: 4.9,
    reviews: 34,
    img: 'src/images/img1.webp',
    imgHover: 'src/images/img1sec.webp',
  },
  {
    id: 'n2',
    name: 'Peach Linen Blend',
    fabric: 'Linen',
    price: 14500,
    oldPrice: 19000,
    discount: 24,
    rating: 4.6,
    reviews: 78,
    img: 'src/images/img2.webp',
    imgHover: 'src/images/img1sec.webp',
  },
  {
    id: 'n3',
    name: 'Gold Tissue Designer',
    fabric: 'Designer',
    price: 58000,
    oldPrice: 72000,
    discount: 19,
    rating: 5,
    reviews: 56,
    img: 'src/images/img3.webp',
    imgHover: 'src/images/img3sec.webp',
  },
  {
    id: 'n4',
    name: 'Burgundy Crepe Saree',
    fabric: 'Crepe',
    price: 21000,
    rating: 4.7,
    reviews: 89,
    img: 'src/images/img4.webp',
    imgHover: 'src/images/img4sec.webp',
  },
  {
    id: 'n5',
    name: 'Mint Green Patola',
    fabric: 'Patola',
    price: 42000,
    oldPrice: 55000,
    discount: 24,
    rating: 4.8,
    reviews: 45,
    img: 'src/images/img5.webp',
    imgHover: 'src/images/img5sec.webp',
  },
  {
    id: 'n6',
    name: 'Pearl White Georgette',
    fabric: 'Georgette',
    price: 19500,
    rating: 4.5,
    reviews: 112,
    img: 'src/images/img6.webp',
    imgHover: 'src/images/img6sec.webp',
  },
];

export default function NewArrivals() {
  return (
    <section id="new-arrivals" className="py-16 md:py-24">
      <div className="container-luxe">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="eyebrow-label mb-2">Freshly Woven</p>
            <h2 className="text-4xl md:text-5xl font-medium text-foreground">
              New Arrivals
            </h2>
          </div>
          <a
            href="#new"
            className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-secondary transition-colors group"
          >
            Explore All
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {newArrivals.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
