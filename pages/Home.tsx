
import React, { useState, useMemo } from 'react';
import HeroBanner from '../components/home/HeroBanner';
import ProductList from '../components/home/ProductList';
import Pagination from '../components/home/Pagination';
import SearchFilter from '../components/home/SearchFilter';
import { products } from '../data/products';

const ITEMS_PER_PAGE = 6;

const Home: React.FC = () => {
    const [currentPage, setCurrentPage] = useState(1);
    const [searchTerm, setSearchTerm] = useState('');

    const filteredProducts = useMemo(() => {
        return products.filter(product =>
            product.name.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [searchTerm]);

    const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);

    const currentProducts = useMemo(() => {
        const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
        const endIndex = startIndex + ITEMS_PER_PAGE;
        return filteredProducts.slice(startIndex, endIndex);
    }, [currentPage, filteredProducts]);

    const handlePageChange = (page: number) => {
        setCurrentPage(page);
        window.scrollTo(0, 0);
    };

    return (
        <div className="space-y-12">
            <HeroBanner />
            <section>
                <h2 className="text-3xl font-bold text-center mb-8 text-gray-800 dark:text-gray-200">Our Products</h2>
                <SearchFilter searchTerm={searchTerm} onSearchChange={setSearchTerm} />
                <ProductList products={currentProducts} />
                <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={handlePageChange}
                />
            </section>
        </div>
    );
};

export default Home;
