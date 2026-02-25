import React from 'react';
import { Calendar, User, Facebook, Twitter, Linkedin, Link2 } from 'lucide-react';

const BlogArticle = ({ id }) => {
    return (
        <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm">
            <div className="w-full h-[400px] overflow-hidden bg-gray-50">
                <img
                    src="/images/products/product/Firebase business makes your profit.jpg"
                    alt="Blog Cover"
                    className="w-full h-full object-cover"
                    onError={(e) => { e.target.src = '/images/categories/fresh-vegetables.jpg'; }}
                />
            </div>

            <div className="p-6 md:p-10">
                <div className="flex items-center gap-4 text-xs text-gray-500 mb-6 font-semibold">
                    <span className="flex items-center gap-1.5"><Calendar size={14} className="text-gray-400" /> 15 Sep, 2023</span>
                    <span className="flex items-center gap-1.5"><User size={14} className="text-gray-400" /> Organic Store</span>
                </div>

                <h1 className="text-2xl md:text-3xl font-bold text-gray-900 leading-tight mb-6">
                    Shion Fixation: Fueling Your Passion for All Things Stylish
                </h1>

                <div className="text-gray-600 text-sm leading-relaxed space-y-6">
                    <p>
                        Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat. Ut wisi enim ad minim veniam, quis nostrud exerci tation ullamcorper suscipit lobortis nisl ut aliquip ex ea commodo consequat. Duis autem vel eum iriure dolor in hendrerit in vulputate velit esse molestie consequat, vel illum dolore eu feugiat nulla facilisis at vero eros et accumsan et iusto odio dignissim qui blandit praesent luptatum zzril delenit augue duis dolore te feugait nulla facilisi.
                    </p>

                    <p>
                        Nam liber tempor cum soluta nobis eleifend option congue nihil imperdiet doming id quod mazim placerat facer possim assum. Typi non habent claritatem insitam; est usus legentis in iis qui facit eorum claritatem.
                    </p>

                    <blockquote className="bg-green-50/50 border-l-4 border-green-600 p-6 md:px-8 text-lg md:text-xl font-bold italic text-gray-800 leading-snug rounded-r-lg my-8">
                        "Integer posuere odio ullamcorper semper eu bibendum, sodales pharetra ac ornare proin auctor, cats phasellus curae fusce magnis. Molestie tempus fusce nullam feugiat nibh praesent porttitor: hac per natoque risus vivamus senectus mi posuere. parturient conque nec tempor gravida aliquet"
                    </blockquote>

                    <p>
                        Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Vestibulum tortor quam, feugiat vitae, ultricies eget, tempor sit amet, ante. Donec eu libero sit amet quam egestas semper. Aenean ultricies mi vitae est. Mauris placerat eleifend leo. Quisque sit amet est et sapien ullamcorper pharetra. Vestibulum erat wisi, condimentum sed, commodo vitae, ornare sit amet, wisi.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-8">
                        <img src="/images/categories/fresh-vegetables.jpg" alt="Info 1" className="w-full h-48 object-cover rounded-xl shadow-sm" />
                        <img src="/images/categories/Organic Blueberries.jpg" alt="Info 2" className="w-full h-48 object-cover rounded-xl shadow-sm" onError={(e) => { e.target.src = '/images/categories/Organic Lemonade.jpg'; }} />
                    </div>

                    <p>
                        Quisque eu justo vel dui eleifend porttitor et vitae orci. In non orci id arcu pulvinar egestas sit amet at est. Integer eu mauris eu mi ullamcorper laoreet vel non est. Maecenas sed turpis egestas elit ultrices condimentum et sit amet tortor. Suspendisse potenti. Nam nec diam porta enim ultricies pulvinar. Mauris porttitor dolor nec nibh accumsan, nec aliquet urna malesuada. Proin scelerisque urna non augue porttitor accumsan.
                    </p>
                </div>

                {/* Tags and Share */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 mt-10 pt-6 border-t border-gray-100">
                    <div className="flex items-center gap-3">
                        <span className="text-sm font-bold text-gray-900">Tags:</span>
                        <div className="flex gap-2">
                            <span className="px-3 py-1 bg-gray-50 text-xs text-gray-600 font-semibold rounded border border-gray-100 hover:border-green-600 hover:text-green-600 transition cursor-pointer">course</span>
                            <span className="px-3 py-1 bg-gray-50 text-xs text-gray-600 font-semibold rounded border border-gray-100 hover:border-green-600 hover:text-green-600 transition cursor-pointer">web</span>
                            <span className="px-3 py-1 bg-gray-50 text-xs text-gray-600 font-semibold rounded border border-gray-100 hover:border-green-600 hover:text-green-600 transition cursor-pointer">write</span>
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <span className="text-sm font-bold text-gray-900">Social Share:</span>
                        <div className="flex gap-2 text-gray-500">
                            <a href="#" className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center hover:bg-green-600 hover:text-white transition hover:border-green-600"><Facebook size={14} /></a>
                            <a href="#" className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center hover:bg-green-600 hover:text-white transition hover:border-green-600"><Twitter size={14} /></a>
                            <a href="#" className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center hover:bg-green-600 hover:text-white transition hover:border-green-600"><Linkedin size={14} /></a>
                            <a href="#" className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center hover:bg-green-600 hover:text-white transition hover:border-green-600"><Link2 size={14} /></a>
                        </div>
                    </div>
                </div>

                {/* Author Block */}
                <div className="mt-12 p-8 bg-gray-50 rounded-xl flex flex-col md:flex-row items-center md:items-start gap-6 border border-gray-100">
                    <img src="/images/categories/Organic Strawberries.webp" alt="Author" className="w-24 h-24 rounded-full object-cover shadow-sm border border-gray-200" onError={(e) => { e.target.src = '/images/categories/Organic Oranges.png'; }} />
                    <div className="flex-1 text-center md:text-left">
                        <span className="text-xs text-gray-500 font-semibold">Author</span>
                        <h4 className="text-xl font-bold text-gray-900 mb-2">Vella Mclaren</h4>
                        <p className="text-sm text-gray-600 leading-relaxed mb-4">
                            Donec sed odio dui. Nullam quis risus eget urna mollis ornare vel eu leo. Nullam id dolor id nibh ultricies vehicula ut id elit.
                        </p>
                        <div className="flex gap-2 justify-center md:justify-start text-gray-400">
                            <a href="#" className="w-8 h-8 bg-white border border-gray-200 rounded-full flex items-center justify-center hover:text-green-600 transition shadow-sm"><Facebook size={14} /></a>
                            <a href="#" className="w-8 h-8 bg-white border border-gray-200 rounded-full flex items-center justify-center hover:text-green-600 transition shadow-sm"><Twitter size={14} /></a>
                            <a href="#" className="w-8 h-8 bg-white border border-gray-200 rounded-full flex items-center justify-center hover:text-green-600 transition shadow-sm"><Linkedin size={14} /></a>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default BlogArticle;
