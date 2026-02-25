import React from 'react';
import MainLayout from '../layouts/MainLayout';
import ContactHero from '../components/contact/ContactHero';
import ContactInfoMap from '../components/contact/ContactInfoMap';
import ContactForm from '../components/contact/ContactForm';

const Contact = () => {
    return (
        <MainLayout>
            <ContactHero />
            <ContactInfoMap />
            <ContactForm />
        </MainLayout>
    );
};

export default Contact;
