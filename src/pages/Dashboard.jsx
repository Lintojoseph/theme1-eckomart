import React from 'react';
import DashboardLayout from '../layouts/DashboardLayout';
import OverviewCards from '../components/dashboard/OverviewCards';
import ChartsSection from '../components/dashboard/ChartsSection';
import TopProductsTable from '../components/dashboard/TopProductsTable';
import CountriesSales from '../components/dashboard/CountriesSales';
import OrdersTable from '../components/dashboard/OrdersTable';
import BestSellers from '../components/dashboard/BestSellers';

const Dashboard = () => {
    return (
        <DashboardLayout>
            <OverviewCards />
            <ChartsSection />

            {/* Top Row: Products and Countries */}
            <div className="flex flex-col lg:flex-row gap-6 mb-8">
                <TopProductsTable />
                <CountriesSales />
            </div>

            {/* Bottom Row: Orders and Sellers */}
            <div className="flex flex-col lg:flex-row gap-6 mb-8">
                <OrdersTable />
                <BestSellers />
            </div>
        </DashboardLayout>
    );
};

export default Dashboard;
