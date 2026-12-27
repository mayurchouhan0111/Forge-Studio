import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Smartphone, Monitor, Layers } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { ROUTES } from '../config/site';

const Projects: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const categories = ['All', 'Mobile Apps', 'Business Software', 'UI/UX & Animation'];

  const filtered =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section
      id="projects"
      className="silk-dark-bg py-20 sm:py-28 px-4 sm:px-8 border-b border-[#F5F2E8]/10"
    >
      <div className="max-w-7xl mx-auto space-y-12 sm:space-y-14">
        {/* Reference-style header row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-3">
            <span className="section-eyebrow">Selected Work</span>
          </div>

          <div className="lg:col-span-6">
            <h2 className="font-display font-medium uppercase leading-[0.88] tracking-[-0.015em] headline-gold-gradient text-[clamp(3.2rem,8.5vw,6.4rem)]">
              Case Study
            </h2>
            <p className="font-display text-lg sm:text-2xl text-[#F5F2E8]/85 mt-1">
              Real Products &amp; Engineering Evidence
            </p>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <p className="text-xs text-[#A8A298] leading-relaxed">
              Every project clearly states whether it is production client work, an internal product demo, or an engineering showcase.
            </p>
            <Link to={ROUTES.work} className="pill-cta">
              <span>View All Work</span>
              <span className="pill-arrow">
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </Link>
          </div>
        </div>

        {/* Category filter tabs */}
        <div role="tablist" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
          {categories.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-[11px] uppercase tracking-[0.12em] font-medium border transition-colors ${
                  active
                    ? 'bg-[#FF4D19] border-[#FF4D19] text-[#080808]'
                    : 'bg-transparent border-[#F5F2E8]/20 text-[#C5BFB4] hover:border-[#F5F2E8]/50 hover:text-[#F5F2E8]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Large editorial 2-column case study grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10">
          {filtered.map((project, idx) => {
            const Icon =
              project.visualTheme.deviceType === 'mobile'
                ? Smartphone
                : project.visualTheme.deviceType === 'desktop'
                ? Monitor
                : Layers;

            return (
              <Link
                key={project.slug}
                to={`/work/${project.slug}`}
                className="group block space-y-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D19] rounded-2xl"
              >
                <div className="relative overflow-hidden rounded-2xl border border-[#F5F2E8]/12 bg-[#141414] aspect-[16/11]">
                  {project.coverImage ? (
                    <img
                      src={project.coverImage}
                      alt={project.coverAlt || project.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-700"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-[radial-gradient(ellipse_at_center,rgba(255,77,25,0.12),transparent_65%)]">
                      <Icon className="w-10 h-10 text-[#FF4D19] mb-4" aria-hidden="true" />
                      <p className="font-display uppercase text-2xl text-[#F5F2E8] tracking-wide">
                        {project.shortTitle}
                      </p>
                      <p className="text-xs text-[#A8A298] mt-2 max-w-xs">
                        Authentic screenshots pending owner approval. No fabricated UI or stock imagery shown.
                      </p>
                    </div>
                  )}

                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#080808]/85 backdrop-blur-sm border border-[#F5F2E8]/15 text-[10px] uppercase tracking-[0.12em] text-[#F5F2E8]">
                    {project.status}
                  </span>

                  <span className="absolute bottom-4 right-4 w-10 h-10 rounded-full bg-[#FF4D19] text-[#080808] flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </span>
                </div>

                <div className="flex items-start justify-between gap-4 pt-1">
                  <div>
                    <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#F5F2E8] group-hover:text-[#FFF1A8] transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs text-[#A8A298] mt-1 line-clamp-2 max-w-lg">
                      {project.summary}
                    </p>
                  </div>
                  <span className="font-display text-sm text-[#FF4D19] tracking-widest flex-shrink-0 pt-1">
                    0{idx + 1}
                  </span>
                </div>

                <div className="flex flex-wrap gap-3 text-[11px] uppercase tracking-[0.1em] text-[#8C867D] border-t border-[#F5F2E8]/10 pt-3">
                  <span>{project.category}</span>
                  <span>·</span>
                  <span>{project.technologies.slice(0, 3).join(' / ')}</span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;
