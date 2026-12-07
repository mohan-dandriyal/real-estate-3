"use client";
import type { AboutStoryData } from '@/type/section';
import React from 'react';
import Link from 'next/link';

export default function AboutWeAreSection({ data }: { data: AboutStoryData }) {
  return (
    <>
      <section className="py-[30px] bg-surface">
        <div className="w-full max-w-[1320px] mx-auto px-[24px] max-md:px-[20px] max-md:overflow-x-hidden flex max-md:flex-col max-md:items-stretch max-md:gap-[24px] gap-[60px] items-center">

          {/* Left Complex Images (img-box1 equivalent) */}
          <div className="w-full max-md:min-h-[380px] max-md:block flex-1 relative min-h-[560px]">

            {/* shape-mockup (dots) */}
            <div className="absolute bottom-[65px] left-0 z-0 max-md:block max-md:w-[60px] max-md:top-[220px] max-md:bottom-auto max-md:left-[-10px] max-md:z-0 [&_img]:max-md:w-full [&_img]:max-md:h-auto">
              <img src={data.shapeImage} alt={data.ui.shapeAlt} className="block" />
            </div>

            {/* img1 (Woman Image) */}
            <div className="absolute top-[20px] left-[20px] z-[1] w-[60%] h-[460px] max-md:w-[70%] max-md:h-[280px] max-md:top-0 max-md:left-0 [&_img]:max-md:[clip-path:polygon(0_0,_100%_0,_100%_100%,_60px_100%,_0_calc(100%_-_60px))]">
              <img src={data.image1} alt={data.ui.image1Alt} className="w-full h-full object-cover block [clip-path:polygon(0_0,_100%_0,_100%_100%,_140px_100%,_0_calc(100%_-_140px))]" />
            </div>

            {/* about-grid (Orange Box) */}
            <div className="absolute top-[20px] right-0 z-[2] bg-[var(--color-accent)] text-white py-[40px] px-[30px] text-center w-[190px] max-md:w-[140px] max-md:py-[20px] max-md:px-[15px] max-md:top-0 max-md:right-0 [&_h3]:max-md:text-[2rem] [&_p]:max-md:text-[0.8rem] [&_p]:max-md:leading-[1.3] [&_p]:max-md:mt-[5px]">
              <h3 className="text-[3.5rem] font-[800] m-0 leading-[1]"><span>{data.experienceYears}</span></h3>
              <p className="mt-[10px] mb-0 font-[600] text-[1.05rem] leading-[1.5]" dangerouslySetInnerHTML={{ __html: data.experienceText }}></p>
            </div>

            {/* img2 (Workers Image) */}
            <div className="absolute bottom-[60px] right-0 z-[2] w-[320px] h-[200px] max-md:w-[220px] max-md:h-[140px] max-md:bottom-[20px] max-md:right-0 [&_img]:max-md:border-[5px]">
              <img src={data.image2} alt={data.ui.image2Alt} className="w-full h-full object-cover border-[10px] border-solid border-white block" />
            </div>
          </div>

          {/* Right Content */}
          <div className="flex-1 pl-[40px] max-md:pl-0">
            <div className="mb-[30px]">
              <span className="inline-block text-[var(--color-accent)] py-[6px] font-[700] text-[0.95rem] mb-[16px]">
                {data.tagline}
              </span>
              <h2 className="font-semibold text-[3.2rem] font-[800] text-[var(--color-primary)] leading-[1.15] m-0">
                {data.title}
              </h2>
            </div>

            <p className="mt-[-0.5rem] mb-[40px] text-[#555] text-[1.05rem] leading-[1.7]">
              {data.description}
            </p>

            <div className="flex gap-[20px] items-start mb-[40px]">
              <div className="w-[60px] h-[60px] bg-[var(--color-accent-soft)] flex items-center justify-center shrink-0">
                <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"></circle>
                  <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
                  <path d="M2 12h20"></path>
                </svg>
              </div>
              <div>
                <h4 className="text-[1.15rem] font-[700] mb-[10px] text-[var(--color-primary)] uppercase">{data.worldwideServicesLabel}</h4>
                <p className="text-[1.05rem] text-[#555] leading-[1.6] m-0">
                  {data.worldwideServicesDescription}
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}