
import { Product } from '../types';

export const products: Product[] = [
  ...Array.from({ length: 20 }, (_, i) => ({
    id: i + 1,
    name: `Futuristic Gadget ${i + 1}`,
    description: 'A sleek and modern gadget for your everyday needs.',
    longDescription: 'Discover the next generation of technology with the Futuristic Gadget. This device integrates seamlessly into your life, offering unparalleled performance and a stunning design. Built with premium materials, it provides a tactile and responsive experience. Whether for work or play, this gadget is your perfect companion.',
    price: parseFloat((199.99 + i * 17.5).toFixed(2)),
    image: `https://picsum.photos/seed/${i + 1}/600/600`,
    rating: parseFloat((4.2 + (i % 9) / 10).toFixed(1)),
    reviews: 120 + i * 15,
  })),
];
