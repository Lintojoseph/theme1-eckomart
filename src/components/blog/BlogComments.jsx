import React from 'react';

const BlogComments = () => {
    return (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 md:p-10 mt-8">

            {/* 03 Comments */}
            <div className="mb-12">
                <h3 className="text-xl font-bold text-gray-900 mb-8 pb-4 border-b border-gray-100">03 Comments</h3>

                <div className="space-y-8">
                    {/* Comment 1 */}
                    <div className="flex gap-4 md:gap-6">
                        <img src="/images/categories/Organic Lemonade.jpg" alt="User 1" className="w-14 h-14 rounded-full object-cover shadow-sm" onError={(e) => { e.target.src = '/images/categories/fresh-vegetables.jpg'; }} />
                        <div className="flex-1">
                            <div className="flex justify-between items-start mb-2">
                                <div>
                                    <span className="text-[10px] text-gray-400 font-semibold tracking-wider">Sep 25, 2024</span>
                                    <h5 className="font-bold text-sm text-gray-900 mb-2">Amelia Gunner</h5>
                                </div>
                                <button className="text-[10px] font-bold text-green-600 hover:text-green-700 transition uppercase tracking-wider">Reply</button>
                            </div>
                            <p className="text-xs text-gray-500 leading-relaxed">
                                Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes.
                            </p>
                        </div>
                    </div>

                    {/* Reply (nested) */}
                    <div className="flex gap-4 md:gap-6 ml-12 md:ml-20">
                        <img src="/images/categories/Organic Oranges.png" alt="User 2" className="w-14 h-14 rounded-full object-cover shadow-sm" onError={(e) => { e.target.src = '/images/categories/fresh-vegetables.jpg'; }} />
                        <div className="flex-1">
                            <div className="flex justify-between items-start mb-2">
                                <div>
                                    <span className="text-[10px] text-gray-400 font-semibold tracking-wider">Sep 25, 2024</span>
                                    <h5 className="font-bold text-sm text-gray-900 mb-2">Amelia Gunner</h5>
                                </div>
                                <button className="text-[10px] font-bold text-green-600 hover:text-green-700 transition uppercase tracking-wider">Reply</button>
                            </div>
                            <p className="text-xs text-gray-500 leading-relaxed">
                                Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Add Review */}
            <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2 pb-2">Add a Review</h3>
                <p className="text-xs text-gray-400 mb-6">Your email address will not be published. Required fields are marked *</p>

                <form className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <input type="text" placeholder="Name*" className="w-full bg-white border border-gray-100 shadow-sm outline-none px-4 py-3 text-xs rounded focus:border-green-400 transition" />
                        <input type="email" placeholder="Email*" className="w-full bg-white border border-gray-100 shadow-sm outline-none px-4 py-3 text-xs rounded focus:border-green-400 transition" />
                    </div>
                    <textarea rows="6" placeholder="Write Message Here..." className="w-full bg-white border border-gray-100 shadow-sm outline-none px-4 py-3 text-xs rounded focus:border-green-400 transition resize-y"></textarea>

                    <button type="button" className="bg-green-600 hover:bg-green-700 text-white font-bold text-xs px-8 py-3.5 rounded shadow-sm transition inline-block mt-2">
                        Submit Now
                    </button>
                </form>
            </div>

        </div>
    );
};

export default BlogComments;
