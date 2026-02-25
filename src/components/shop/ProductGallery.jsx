import React from 'react';

const ProductGallery = () => {
    const images = [
        '/images/products/salesection/Drink fresh corn juice.jpg',
        '/images/products/product/healthyfood-1.jpg',
        '/images/products/product/healthyfood-2.jpg',
        '/images/products/product/vitamin-1.jpg',
        '/images/categories/Organic Blueberries.jpg',
    ];

    return (
        <div className="flex flex-col gap-4">
            {/* Main Image */}
            <div className="border border-gray-100 rounded-xl overflow-hidden bg-white flex items-center justify-center p-4">
                <img
                    src="/images/products/product/Firebase business makes your profit.jpg"
                    alt="Product Main"
                    className="w-full max-h-[400px] object-contain"
                    onError={(e) => { e.target.src = '/images/categories/fresh-vegetables.jpg'; }}
                />
            </div>

            {/* Thumbnails */}
            <div className="flex gap-4 overflow-x-auto hide-scrollbar">
                {images.map((img, idx) => (
                    <button
                        key={idx}
                        className={`w-20 h-20 rounded-lg border flex-shrink-0 flex items-center justify-center p-2 bg-white transition hover:border-green-500 ${idx === 0 ? 'border-green-500' : 'border-gray-100'}`}
                    >
                        <img
                            src={img}
                            alt={`Thumbnail ${idx}`}
                            className="w-full h-full object-contain"
                            onError={(e) => { e.target.src = '/images/categories/Organic Oranges.png'; }}
                        />
                    </button>
                ))}
            </div>
        </div>
    );
};

export default ProductGallery;
