import React, { useState } from 'react';

const ProductTabs = () => {
    const [activeTab, setActiveTab] = useState('details');

    return (
        <div className="mt-16 bg-white pt-8 border-t border-gray-100">
            {/* Tabs */}
            <div className="flex flex-wrap gap-2 md:gap-4 border-b border-gray-200 pb-px mb-8">
                <button
                    onClick={() => setActiveTab('details')}
                    className={`px-6 py-3 font-semibold text-sm rounded-t-lg transition ${activeTab === 'details' ? 'bg-green-600 text-white' : 'text-gray-600 hover:text-green-600 border border-transparent hover:border-gray-200'}`}
                >
                    Product Details
                </button>
                <button
                    onClick={() => setActiveTab('additional')}
                    className={`px-6 py-3 font-semibold text-sm rounded-t-lg transition ${activeTab === 'additional' ? 'bg-green-600 text-white' : 'text-gray-600 hover:text-green-600 border border-transparent hover:border-gray-200'}`}
                >
                    Additional Information
                </button>
                <button
                    onClick={() => setActiveTab('reviews')}
                    className={`px-6 py-3 font-semibold text-sm rounded-t-lg transition ${activeTab === 'reviews' ? 'bg-green-600 text-white' : 'text-gray-600 hover:text-green-600 border border-transparent hover:border-gray-200'}`}
                >
                    Customer Reviews (01)
                </button>
            </div>

            {/* Content */}
            <div className="text-gray-500 text-sm leading-relaxed">
                {activeTab === 'details' && (
                    <div className="animate-in fade-in duration-300">
                        <p className="mb-8">
                            Uninhibited carnally hired played in whimpered dear gorilla koala depending and much yikes off far quetzal goodness and from for
                            grimaced goodness unaccountably and meadowlark near unblushingly crucial scallop tightly neurotic hungrily some and dear
                            furiously this apart.
                        </p>

                        <div className="flex flex-col md:flex-row gap-8 items-start">
                            <img
                                src="/images/categories/fresh-vegetables.jpg"
                                alt="Details Image"
                                className="w-full md:w-[400px] h-[250px] object-cover rounded-xl shadow-md lg:shrink-0"
                            />
                            <div>
                                <h3 className="text-lg font-bold text-gray-900 mb-4">All Natural Italian-Style Chicken Meatballs</h3>
                                <p className="mb-4">
                                    Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Vestibulum tortor quam,
                                    feugiat vitae, ultricies eget, tempor sit amet, ante. Donec eu libero sit amet quam egestas semper. Aenean ultricies mi vitae
                                    est. Mauris placerat eleifend leo.
                                </p>
                                <p className="mb-4">
                                    Elementum sodales hendrerit, ullamcorper urna justo.
                                </p>
                                <p>
                                    Habitasse venenatis gravida nisl, sollicitudin posuere.
                                </p>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'additional' && (
                    <div className="animate-in fade-in duration-300">
                        <p>Additional information about weight, dimensions, and nutritional facts will be displayed here.</p>
                    </div>
                )}

                {activeTab === 'reviews' && (
                    <div className="animate-in fade-in duration-300">
                        <p>Customer reviews will be fetched and displayed here.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ProductTabs;
