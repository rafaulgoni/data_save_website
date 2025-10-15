
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { products } from '../data/products';
import NotFound from './NotFound';
import { useCart } from '../context/CartContext';

const StarIcon = ({ filled }: { filled: boolean }) => (
    <svg className={`w-5 h-5 ${filled ? 'text-yellow-400' : 'text-gray-300 dark:text-gray-500'}`} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
);


const ProductDetail: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const { addToCart } = useCart();
    const product = products.find(p => p.id.toString() === id);

    if (!product) {
        return <NotFound />;
    }

    const handleAddToCart = () => {
        addToCart(product);
    }

    return (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl overflow-hidden">
            <div className="md:flex">
                <div className="md:flex-shrink-0">
                    <img className="h-full w-full object-cover md:w-96" src={product.image} alt={product.name} />
                </div>
                <div className="p-8">
                    <div className="uppercase tracking-wide text-sm text-primary-500 font-semibold">New Arrival</div>
                    <h1 className="block mt-1 text-4xl leading-tight font-extrabold text-gray-900 dark:text-white">{product.name}</h1>
                    <p className="mt-4 text-gray-600 dark:text-gray-300">{product.longDescription}</p>
                    <div className="mt-6 flex items-center">
                        <div className="flex items-center">
                            {[...Array(5)].map((_, i) => (
                                <StarIcon key={i} filled={i < Math.round(product.rating)} />
                            ))}
                        </div>
                        <span className="ml-3 text-gray-600 dark:text-gray-400">{product.rating} ({product.reviews} reviews)</span>
                    </div>
                    <div className="mt-8">
                        <span className="text-3xl font-bold text-gray-900 dark:text-white">${product.price.toFixed(2)}</span>
                    </div>
                    <div className="mt-8">
                        <button onClick={handleAddToCart} className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700">
                            Add to Cart
                        </button>
                    </div>
                </div>
            </div>
            {/* Could add ReviewSection and RelatedProducts here */}
        </div>
    );
};

export default ProductDetail;
