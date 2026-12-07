"use client";

import { useState, useEffect, useRef } from 'react';
import { ArrowRight, Sparkles, Users, TrendingUp, ChevronDown, Bot, Code2, Palette } from 'lucide-react';
import Link from "next/link";
import { m, useScroll, useTransform } from 'framer-motion';
import { getAllCategories } from '@/config/servicesConfig';
import Layout from '@/components/layout/Layout';
import { supportingPagesSEO } from '@/data/seoMetadata';
import { buildServicesShellGraph } from '@/lib/schema/shellSchemas';
import RelatedServices from '@/components/RelatedServices';
import s from './services.module.css';
const heroImg = "/images/optimized/team-group-photo.webp";
const creativeImg = "/attached_assets/837b9d2d4233bb346c214826035215a37160c085-3840x1432_1763049729526.avif";
const automationImg = "/images/services/business-team-celebrating.webp";
const aiImg = "/attached_assets/stock_images/artificial_intellige_3ed7faa2.jpg";
const developmentImg = "/attached_assets/pexels-googledeepmind-18069696_1765744113899.jpg";

const categoryImages: Record<string, string> = {
  'creativeDesign': creativeImg,
  'aiAgents': aiImg,
  'specialistAi': aiImg,
  'growthAutomation': automationImg,
  'development': developmentImg,
};

const categoryIcons: Record<string, any> = {
  'creativeDesign': Palette,
  'aiAgents': Bot,
  'specialistAi': Sparkles,
  'growthAutomation': TrendingUp,
  'development': Code2,
};

const categoryColors: Record<string, { gradient: string; accent: string; glow: string }> = {
  'creativeDesign': {
    gradient: 'from-[#c4ff4d] via-lime-400 to-green-400',
    accent: '#c4ff4d',
    glow: 'shadow-[0_0_60px_rgba(196,255,77,0.4)]'
  },
  'aiAgents': {
    gradient: 'from-purple-400 via-violet-500 to-indigo-500',
    accent: '#8b5cf6',
    glow: 'shadow-[0_0_60px_rgba(139,92,246,0.4)]'
  },
  'growthAutomation': {
    gradient: 'from-orange-400 via-orange-500 to-amber-500',
    accent: '#f97316',
    glow: 'shadow-[0_0_60px_rgba(249,115,22,0.4)]'
  },
  'development': {
    gradient: 'from-cyan-400 via-blue-500 to-indigo-500',
    accent: '#06b6d4',
    glow: 'shadow-[0_0_60px_rgba(6,182,212,0.4)]'
  },
};

const categoryTaglines: Record<string, string> = {
  'creativeDesign': 'Content, media, and branding that captivate.',
  'aiAgents': 'Your 24/7 digital workforce — smarter, faster, scalable.',
  'growthAutomation': 'Automate growth. Amplify profit. Accelerate success.',
  'development': 'Build custom AI solutions and software that scales.',
};

/** The real number is in the first HTML, so it never reads "0%" while scripts load. */
function AnimatedCounterInline({ value, suffix = '' }: { value: number; suffix?: string }) {
  return <span>{value}{suffix}</span>;
}

/** children = the client quotes: shown after everything else, above the footer. */
export default function PageContent({ children }: { children?: React.ReactNode }) {
  const categories = getAllCategories();
  const validCategoryIds = categories.map(c => c.id);
  
  const getInitialCategory = () => {
    if (typeof window === 'undefined') return 'creativeDesign';
    const hash = window.location.hash.slice(1);
    if (hash && validCategoryIds.includes(hash)) {
      return hash;
    }
    return 'creativeDesign';
  };
  
  const [activeCategory, setActiveCategory] = useState(getInitialCategory);
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });

  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);

  const activeColor = categoryColors[activeCategory] || categoryColors.creativeDesign;
  const activeCategoryData = categories.find(c => c.id === activeCategory);

  const getUniqueServices = (category: typeof categories[0]) => {
    return category.items.filter(item => item.slug !== category.featured.slug);
  };
  
  const handleCategoryChange = (categoryId: string) => {
    setActiveCategory(categoryId);
    window.history.replaceState(null, '', `#${categoryId}`);
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.slice(1);
      if (hash && validCategoryIds.includes(hash)) {
        setActiveCategory(hash);
      }
    };
    
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [validCategoryIds]);

  return (
    <Layout>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildServicesShellGraph()) }}
      />
      
      <div className={s.page}>

      <section ref={heroRef} className={s.hero}>
        <m.div 
          style={{ y: heroY }}
          className={s.heroPic}
        >
          <img 
            src={heroImg}
            alt="Digital Technology Background"
          />
          <div className={s.heroFade}></div>
          <div className={s.glow}></div>
          <m.div
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.1, 0.3, 0.1],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className={s.glow}
          ></m.div>
          <m.div
            animate={{
              scale: [1.2, 1, 1.2],
              opacity: [0.15, 0.35, 0.15],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1
            }}
            className={s.glow}
          ></m.div>
          <m.div
            animate={{
              scale: [1, 1.15, 1],
              opacity: [0.12, 0.3, 0.12],
            }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 2
            }}
            className={s.glow}
          ></m.div>
        </m.div>

        <m.div 
          className={s.heroCopy}
        >
          <m.h1 
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <span>
              Digital marketing &amp; AI services Malta — pick the job to fix
            </span>
          </m.h1>

          <m.p 
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            Creative and growth services, AI agents, software development, and three specialist AI services—organised by the job you need done.
          </m.p>

          <m.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className={s.actions}
          >
            <Link href="/contact">
              <m.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                className={s.primary}
                data-testid="button-start-project"
              >
                Start Your Project
                <ArrowRight />
              </m.button>
            </Link>
            <m.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                const element = document.getElementById('services-section');
                element?.scrollIntoView({ behavior: 'smooth' });
              }}
              className={s.ghost}
              data-testid="button-explore-services"
            >
              Explore Services
            </m.button>
          </m.div>

          <m.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            className={s.quick}
          >
            <Link href="/voice-ai-worker">Voice AI Worker →</Link>
            <a href="#specialist-ai">3 standalone specialist AI services ↓</a>
          </m.div>
        </m.div>

        <m.div
          animate={{
            y: [0, 10, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className={s.chevron}
        >
          <ChevronDown />
        </m.div>
      </section>

      <section className={s.stats}>
        <div className={s.glow}></div>
        <div className={s.glow}></div>
        
        <div>
          <div className={s.statGrid}>
            {[
              { value: 26, suffix: '+', label: 'Specialized Solutions' },
              { value: null, suffix: '', label: 'Performance-Driven Insights', textOnly: true },
              { value: 98, suffix: '%', label: 'Client Retention' }
            ].map((stat, index) => {
              const ref = useRef<HTMLDivElement>(null);
              
              return (
                <m.div
                  key={stat.label}
                  ref={ref}
                  initial={false}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  data-testid={`stat-${index}`}
                >
                  <div className={s.num}>
                    {stat.textOnly ? (
                      <span className={s.words}>{stat.label}</span>
                    ) : (
                      <AnimatedCounterInline value={stat.value!} suffix={stat.suffix} />
                    )}
                  </div>
                  {!stat.textOnly && (
                    <div className={s.label}>{stat.label}</div>
                  )}
                </m.div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="services-section" className={s.services}>
        <div className={s.glow}></div>
        <div className={s.glow}></div>
        
        <div className={s.wrap}>
          <m.div
            initial={false}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={s.head}
          >
            <div>
            <span className={s.tag}>
              Our Capabilities
            </span>
            <h2>
              Services Designed for Growth
            </h2>
            </div>
            <div>
            <p>
              Choose the type of help you need. Voice AI Worker is configured for ten industries; our specialist AI services solve three specific business, shopping, and employee-support needs.
            </p>
            <p>
              Every service on this page is delivered by one of 8 departments at <Link href="/" data-testid="link-home-context">OARC Digital</Link>, a marketing agency in Malta.
            </p>
            <div id="specialist-ai" className={s.spec}>
              <Link href="/voice-ai-worker">Voice AI Worker →</Link>
              <Link href="/services/custom-ai-agents">Custom AI Agents</Link>
              <Link href="/services/conversational-commerce">Conversational Commerce</Link>
              <Link href="/services/ai-employee-service-desk">AI Concierge</Link>
            </div>
            </div>
          </m.div>

          <div className={s.tabs}>
            {categories.map((category) => {
              const Icon = categoryIcons[category.id] || Sparkles;
              const isActive = activeCategory === category.id;

              return (
                <m.button
                  key={category.id}
                  onClick={() => handleCategoryChange(category.id)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={isActive ? `${s.tab} ${s.tabOn}` : s.tab}
                  data-testid={`tab-${category.id}`}
                >
                  <span>
                    <Icon />
                    {category.title}
                  </span>
                </m.button>
              );
            })}
          </div>

          {activeCategoryData && (
            <m.div
              key={activeCategory}
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className={s.feature}>
                <img 
                  src={categoryImages[activeCategory] || creativeImg}
                  alt={activeCategoryData.title}
                  className={activeCategory === 'growthAutomation' ? s.faces : undefined}
                />
                <div className={s.featureCopy}>
                  <div>
                    <m.div
                      initial={false}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 }}
                    >
                      <p>
                        {categoryTaglines[activeCategory] || 'Transform your business'}
                      </p>
                      <h3>
                        {activeCategoryData.featured.title}
                      </h3>
                      <Link href={`/services/${activeCategoryData.featured.route || activeCategoryData.featured.slug}`}>
                        <button
                          className={s.primary}
                          data-testid={`button-featured-${activeCategoryData.featured.slug}`}
                        >
                          Discover More
                          <ArrowRight />
                        </button>
                      </Link>
                    </m.div>
                  </div>
                </div>
              </div>

              <div className={s.cards}>
                {getUniqueServices(activeCategoryData).map((service, index) => {
                  const ServiceIcon = service.icon;
                  const bgImage = categoryImages[activeCategory] || creativeImg;
                  
                  return (
                    <Link key={service.slug} href={`/services/${service.route || service.slug}`}>
                      <m.div
                        initial={false}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className={s.card}
                        data-testid={`card-service-${service.slug}`}
                      >
                        <div 
                          className={s.cardPic}
                          style={{
                            backgroundImage: `url(${bgImage})`,
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                          }}
                        />
                        <div className={s.glow} />
                        
                        <div className={s.cardBody}>
                          {ServiceIcon && (
                            <div className={s.icon}>
                              <ServiceIcon />
                            </div>
                          )}
                          
                          <div className={s.cardTitle}>
                            <h4>
                              {service.title}
                            </h4>
                            {service.badge && (
                              <span className={s.badge}>
                                {service.badge}
                              </span>
                            )}
                          </div>

                          {service.description && (
                            <p>
                              {service.description}
                            </p>
                          )}
                          
                          <div className={s.discover}>
                            Discover More
                            <ArrowRight />
                          </div>
                        </div>
                      </m.div>
                    </Link>
                  );
                })}
              </div>
            </m.div>
          )}
        </div>
      </section>

      <section className={s.cta}>
        <div className={s.glow}></div>
        <div className={s.glow}></div>
        
        <div className={s.wrap}>
          <m.div
            initial={false}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2>
              Ready to Transform Your Business?
            </h2>
            <p>
              Connect with our team to explore tailored strategies that drive measurable results.
            </p>
            <Link href="/contact">
              <m.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                className={s.primary}
                data-testid="button-get-started-footer"
              >
                Begin Your Journey
                <ArrowRight />
              </m.button>
            </Link>
          </m.div>
        </div>
      </section>

      </div>

      <div className={s.related}>
        <RelatedServices slug="/services" />
      </div>
      {children}
    </Layout>
  );
}
