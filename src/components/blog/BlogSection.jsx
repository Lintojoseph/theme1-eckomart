import React from "react";
import { Link } from "react-router-dom";
import { Calendar, Folder, Plus } from "lucide-react";
import { blogs } from "../../data/blogs";

const BlogSection = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 py-12">
      {/* SECTION TITLE */}
      <h2 className="text-3xl font-bold text-gray-900 mb-10">
        Latest Blog Post Insights
      </h2>

      {/* BLOG GRID */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {blogs.slice(0, 3).map((blog, index) => (
          <div
            key={index}
            className="bg-white border rounded-2xl overflow-hidden hover:shadow-lg transition"
          >
            {/* IMAGE */}
            <img
              src={blog.image}
              alt={blog.title}
              className="w-full h-56 object-cover"
            />

            {/* CONTENT */}
            <div className="p-6">
              {/* META */}
              <div className="flex items-center gap-6 text-sm text-gray-500 mb-4">
                <span className="flex items-center gap-2">
                  <Calendar size={16} className="text-green-600" />
                  {blog.date}
                </span>
                <span className="flex items-center gap-2">
                  <Folder size={16} className="text-green-600" />
                  {blog.category}
                </span>
              </div>

              {/* TITLE */}
              <h3 className="text-lg font-bold text-gray-900 leading-snug mb-6 line-clamp-2">
                {blog.title}
              </h3>

              {/* CTA */}
              <Link to={`/blog/${blog.id}`} className="inline-flex items-center gap-3 text-sm font-semibold text-gray-900 group">
                <span className="w-9 h-9 flex items-center justify-center rounded-full bg-green-100 text-green-700 group-hover:bg-green-600 group-hover:text-white transition">
                  <Plus size={18} />
                </span>
                Read Details
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default BlogSection;