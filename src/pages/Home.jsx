import React from 'react';
import MainLayout from '../layouts/MainLayout';
import HeroBanner from '../components/banner/HeroBanner';
import FeaturedCategories from '../components/categories/FeaturedCategories';
import SaleSection from '../components/products/SaleSection';
import ProductSection from '../components/products/ProductSection';
import BlogSection from '../components/blog/BlogSection';
import PopularProducts from '../components/products/PopularProducts';

const Home = () => {
    return (
        <MainLayout>
            <HeroBanner />
            <FeaturedCategories />
            <SaleSection />
            <PopularProducts />
            <ProductSection title="Don't miss this week's sales" showFilters={true} />
            <ProductSection title="Don't miss this week's sales" showFilters={true} />
            <BlogSection />
        </MainLayout>
    );
};

export default Home;
