import React from 'react';
import { feedbacksData } from '../../data/about';
import { LayoutGrid } from 'lucide-react'; // simple fallback icon for posthill

const CustomerFeedbacks = () => {
    return (
        <div className="bg-gray-50 py-20 px-4 md:px-8">
            <div className="max-w-7xl mx-auto">

                <h2 className="text-3xl font-bold text-gray-900 mb-10 tracking-tight">Customer Feedbacks</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {feedbacksData.map((feedback, idx) => (
                        <div key={idx} className="bg-white border border-gray-100 rounded-2xl p-8 hover:shadow-md transition-shadow">

                            <div className="flex justify-between items-start mb-6 border-b border-gray-100 pb-6">
                                <div className="flex items-center gap-4">
                                    <img
                                        src={feedback.avatar}
                                        alt={feedback.name}
                                        className="w-14 h-14 rounded-full object-cover border border-gray-200"
                                    />
                                    <div>
                                        <h4 className="font-bold text-gray-900 text-sm">{feedback.name}</h4>
                                        <p className="text-xs text-primary font-semibold">{feedback.role}</p>
                                    </div>
                                </div>

                                {/* Fake posthill logo */}
                                <div className="flex items-center gap-1 opacity-70">
                                    <div className="w-5 h-5 bg-gradient-to-br from-blue-400 to-green-400 flex items-center justify-center rounded-sm">
                                        <span className="w-2 h-2 bg-white rounded-full"></span>
                                    </div>
                                    <span className="text-lg font-bold tracking-tighter text-gray-800">posthill</span>
                                </div>
                            </div>

                            <p className="text-sm text-gray-600 leading-relaxed italic">
                                "{feedback.text}"
                            </p>

                        </div>
                    ))}
                </div>

            </div>
        </div>
    );
};

export default CustomerFeedbacks;
