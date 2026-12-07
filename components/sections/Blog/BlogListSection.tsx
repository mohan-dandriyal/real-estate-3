"use client";
import type { BlogListingData } from '@/type/section';
import React, { useState } from 'react';
import Link from 'next/link';

export default function BlogListSection({ data }: { data: BlogListingData }) {
  const blogs = data.blogs;
  const itemsPerPage = data.ui.itemsPerPage;
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.ceil(blogs.length / itemsPerPage) || 1;
  const currentBlogs = blogs.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  return (
    <>
      
      <div className="blog-list-wrapper [flex:1]">
        <div className="blog-list-container [display:flex] [flex-direction:column] [gap:32px]">
          {currentBlogs.map((blog, i: number) => (
            <div key={i} className="blog-item [border-bottom:1px_solid_var(--color-border)] [padding-bottom:60px]">
              <div className="blog-image-box [height:400px] [border-radius:8px] [overflow:hidden] [margin-bottom:24px] [position:relative]">
                <img src={blog.image} alt={blog.title} className="blog-image [width:100%] [height:100%] [object-fit:cover]" />
</div>
              
              <div className="blog-meta [display:flex] [align-items:center] [gap:24px] [color:var(--color-text-light)] [font-size:0.9rem] [margin-bottom:16px]">
                <div className="blog-meta-item [display:flex] [align-items:center] [gap:8px]">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent)" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                  {data.ui.byLabel} {blog.author}
                </div>
                <div className="blog-meta-item [display:flex] [align-items:center] [gap:8px]">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent)" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                  {blog.date}
                </div>
                <div className="blog-meta-item [display:flex] [align-items:center] [gap:8px]">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent)" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
                  {blog.comments} {data.ui.commentsLabel}
                </div>
              </div>
              
              <h2 className="blog-title [margin-bottom:16px]">
                <Link href={`${data.ui.detailBasePath}/${blog.id}`} className="blog-title-link [color:inherit]">{blog.title}</Link>
              </h2>
              <div className="heading-decorator [display:flex] [align-items:center] [gap:6px] [margin-bottom:32px] [&.center]:[justify-content:center] [&.center]:[margin:0_auto_32px_auto]"><div className="decorator-line [width:45px] [height:5px] [background-color:var(--color-accent)] [border-radius:10px]"></div><div className="decorator-dot [width:8px] [height:8px] [background-color:var(--color-accent)] [border-radius:50%]"></div></div>
              
              <p className="blog-excerpt [color:var(--color-text-light)] [line-height:1.6] [margin-bottom:24px] [font-size:1.05rem]">
                {blog.excerpt}
              </p>
              
              <Link href={`${data.ui.detailBasePath}/${blog.id}`} className="btn-primary [display:inline-flex] [align-items:center] [justify-content:center] [background-color:var(--color-accent)] [color:#fff] [padding:14px_28px] [border-radius:4px] [font-weight:500] [font-size:0.95rem] [transition:all_0.3s_ease] hover:[background-color:var(--color-accent-hover)] hover:[transform:translateY(-2px)] max-[768px]:[font-size:0.95rem] max-[768px]:[padding:8px_16px]">
                {data.ui.readMoreText}
              </Link>
            </div>
          ))}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="blog-pagination [display:flex] [gap:8px] [margin-top:60px]">
            {Array.from({ length: totalPages }, (_, idx) => (
              <button 
                key={idx}
                onClick={() => setCurrentPage(idx + 1)}
                className={`blog-page-btn [width:40px] [height:40px] [cursor:pointer] [border:1px_solid_var(--color-border)] [background-color:var(--color-surface)] [color:inherit] [&.active]:[border:none] [&.active]:[background-color:var(--color-accent)] [&.active]:[color:#fff] ${currentPage === idx + 1 ? 'active' : ''}`}
              >
                {String(idx + 1).padStart(2, '0')}
              </button>
            ))}
            <button 
              onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
              disabled={currentPage === totalPages}
              className="blog-page-btn-next [width:40px] [height:40px] [border:1px_solid_var(--color-border)] [background-color:var(--color-surface)] [cursor:pointer] disabled:[cursor:not-allowed] disabled:[opacity:0.5]"
            >
              {data.ui.nextPageLabel}
            </button>
          </div>
        )}
      </div>
    </>
  );
}
