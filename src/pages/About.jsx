import React from 'react';
import MainLayout from '../layouts/MainLayout';
import AboutHero from '../components/about/AboutHero';
import AboutDestination from '../components/about/AboutDestination';
import TeamSection from '../components/about/TeamSection';
import WhyChooseUs from '../components/about/WhyChooseUs';
import CustomerFeedbacks from '../components/about/CustomerFeedbacks';

const About = () => {
    return (
        <MainLayout>
            <AboutHero />
            <AboutDestination />
            <TeamSection />
            <WhyChooseUs />
            <CustomerFeedbacks />
        </MainLayout>
    );
};

export default About;
