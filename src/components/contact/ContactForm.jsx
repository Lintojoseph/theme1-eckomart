import React from 'react';

const ContactForm = () => {
    return (
        <div className="max-w-7xl mx-auto px-4 pb-20">
            <div className="bg-gray-50/50 rounded-2xl p-6 md:p-12 overflow-hidden relative">

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center relative z-10">

                    {/* Form Section */}
                    <div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-8">Fill Up The Form If You Have Any Question</h2>

                        <form className="space-y-4">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <input
                                    type="text"
                                    placeholder="Name*"
                                    className="w-full bg-white border border-gray-200 outline-none px-4 py-3 text-sm rounded focus:border-green-400 transition"
                                />
                                <input
                                    type="email"
                                    placeholder="Email*"
                                    className="w-full bg-white border border-gray-200 outline-none px-4 py-3 text-sm rounded focus:border-green-400 transition"
                                />
                            </div>

                            <div className="relative">
                                <select className="w-full bg-white border border-gray-200 outline-none px-4 py-3 text-sm rounded text-gray-500 appearance-none focus:border-green-400 transition">
                                    <option>All Categories</option>
                                    <option>Customer Service</option>
                                    <option>Order Issue</option>
                                    <option>Feedback</option>
                                </select>
                                {/* Select arrow */}
                                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                                    <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                                </div>
                            </div>

                            <textarea
                                placeholder="Write Message Here..."
                                rows="4"
                                className="w-full bg-white border border-gray-200 outline-none px-4 py-3 text-sm rounded focus:border-green-400 transition resize-y"
                            ></textarea>

                            <button
                                type="button"
                                className="bg-green-600 hover:bg-green-700 text-white font-semibold text-sm px-6 py-3 rounded shadow-sm transition mt-2"
                            >
                                Send Message
                            </button>
                        </form>
                    </div>

                    {/* Image block section */}
                    <div className="flex justify-center lg:justify-end">
                        <img
                            src="/images/categories/Organic Blueberries.jpg"
                            alt="Contact Form Decoration"
                            className="w-full max-w-[450px] object-cover rounded-xl shadow-lg h-[350px]"
                            onError={(e) => { e.target.src = '/images/categories/fresh-vegetables.jpg'; }}
                        />
                    </div>

                </div>

            </div>
        </div>
    );
};

export default ContactForm;
