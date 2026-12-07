"use client";

import { useState } from 'react';
import Layout from "@/components/layout/Layout";
import { supportingPagesSEO } from "@/data/seoMetadata";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Check, Star, Building2, Zap, Sparkles, Crown, MessageCircle, Lock, ArrowRight, Loader2, Rocket, Target, Clock, Briefcase, Gift, Shield, TrendingUp, Users, Palette, Video, Globe, Bot, Headphones, BarChart3, Smartphone, ShoppingCart, Mail, Calendar } from 'lucide-react';
import { m, AnimatePresence } from 'framer-motion';
import Link from "next/link";
import { SiWhatsapp } from 'react-icons/si';
import { bookingUrl } from "@/lib/utm";
import EnquiryNextSteps from "@/components/EnquiryNextSteps";
import s from "./pricing.module.css";
import { announceLead, leadWhatsAppUrl, openWhatsApp, type LeadDetails } from "@/lib/leadHandoff";

const pricingCategories = [
  { id: 'social', label: 'Social Creative' },
  { id: 'web', label: 'Web Experience' },
  { id: 'ai', label: 'AI Employees' }
];

const valueProps = [
  {
    icon: Target,
    title: "Pay for Outcomes",
    desc: "Not hours. Not outputs. You pay for results that move your revenue needle."
  },
  {
    icon: Clock,
    title: "10x Faster Delivery",
    desc: "What takes agencies 4 weeks, we deliver in days. AI-powered speed."
  },
  {
    icon: Palette,
    title: "Custom to Your Needs",
    desc: "Every package tailored to your industry, goals, and growth stage."
  },
  {
    icon: Rocket,
    title: "Breaking the Old Model",
    desc: "No retainers. No bloated teams. Just pure execution and measurable results."
  }
];

const pricingData = {
  social: [
    {
      name: "STARTER",
      desc: "Build a consistent social presence with video content that converts followers into customers.",
      sub: "Perfect for businesses just getting started",
      guarantee: "30-day money-back guarantee",
      bonuses: [
        { name: "Brand Style Guide", desc: "Complete visual identity system" },
        { name: "Content Calendar Template", desc: "12-month strategic planning tool" },
        { name: "30-Day Strategy Session", desc: "1-on-1 with our creative director" },
        { name: "Hashtag Research Pack", desc: "Industry-specific hashtag strategy" },
        { name: "Free Stock Library Access", desc: "Premium assets unlimited" },
        { name: "Competitor Analysis Report", desc: "Detailed market positioning insights" }
      ],
      features: [
        { name: "12 High-Fidelity Posts/mo", desc: "Scroll-stopping designs that convert" },
        { name: "2 Short-Form Videos/mo", desc: "Reels, TikToks, Stories ready to post" },
        { name: "1 Platform Management", desc: "Full optimization for your main channel" },
        { name: "Custom Design System", desc: "Templates matching your brand DNA" },
        { name: "Monthly Performance Report", desc: "Data-driven insights for growth" },
        { name: "48-Hour Turnaround", desc: "Request today, receive tomorrow" },
        { name: "Dedicated Account Manager", desc: "Your single point of contact" },
        { name: "Unlimited Revisions", desc: "Until you're 100% satisfied" }
      ],
      icon: Sparkles,
      style: "basic",
      cta: "Get Started"
    },
    {
      name: "GROWTH",
      desc: "Scale across multiple platforms with professional video production and community management.",
      sub: "Most Popular",
      guarantee: "ROI guarantee or we work free",
      bonuses: [
        { name: "Deep Competitor Analysis", desc: "5 competitors fully analyzed" },
        { name: "Engagement Strategy Blueprint", desc: "Proven tactics for growth" },
        { name: "Priority 24-Hour Support", desc: "Direct Slack/WhatsApp access" },
        { name: "Quarterly Brand Audit", desc: "Stay ahead of market trends" },
        { name: "Weekly Trend Reports", desc: "Never miss viral opportunities" },
        { name: "Influencer Outreach Templates", desc: "Ready-to-send collaboration scripts" },
        { name: "UGC Content Strategy", desc: "Turn customers into creators" },
        { name: "Crisis Management Protocol", desc: "24/7 reputation protection" }
      ],
      features: [
        { name: "24 High-Fidelity Posts/mo", desc: "Daily content for maximum visibility" },
        { name: "8 Professional Videos/mo", desc: "Studio-quality production included" },
        { name: "3 Platform Management", desc: "Instagram, TikTok, LinkedIn covered" },
        { name: "Community Management", desc: "We engage with your audience daily" },
        { name: "Influencer Outreach", desc: "Partnership opportunities sourced" },
        { name: "Story Templates Pack", desc: "50+ on-brand templates" },
        { name: "Performance Dashboard", desc: "Real-time analytics access" },
        { name: "A/B Testing", desc: "Data-driven creative optimization" }
      ],
      icon: Zap,
      style: "popular",
      cta: "Accelerate Growth"
    },
    {
      name: "SCALE",
      desc: "Your full creative department at a fraction of in-house cost. Enterprise-grade output.",
      sub: "Enterprise Grade",
      guarantee: "Performance-based pricing available",
      bonuses: [
        { name: "Dedicated Creative Lead", desc: "Senior creative on your account" },
        { name: "Quarterly Brand Refresh", desc: "Stay fresh, never stale" },
        { name: "UGC Creator Network Access", desc: "Pre-vetted creators on demand" },
        { name: "White-Label Reporting", desc: "Your brand, our insights" },
        { name: "VIP Strategy Calls Monthly", desc: "Direct access to founders" },
        { name: "Crisis Management 24/7", desc: "Reputation protection guaranteed" },
        { name: "Paid Ad Creative Library", desc: "50+ proven ad templates" },
        { name: "Priority Feature Access", desc: "Beta features before anyone" }
      ],
      features: [
        { name: "Daily Posting (32/mo)", desc: "Omnichannel presence achieved" },
        { name: "16 Cinematic Videos/mo", desc: "Production value that stands out" },
        { name: "All Platforms Managed", desc: "Instagram, TikTok, LinkedIn, X, YouTube" },
        { name: "Paid Ad Creative", desc: "Performance-optimized ad sets" },
        { name: "Influencer Campaigns", desc: "End-to-end campaign management" },
        { name: "Real-Time Analytics", desc: "Dashboard with live metrics" },
        { name: "Unlimited Revisions", desc: "Perfect is the only standard" },
        { name: "Same-Day Emergency", desc: "Rush requests handled immediately" }
      ],
      icon: Crown,
      style: "premium",
      cta: "Dominate Market"
    }
  ],
  web: [
    { 
      name: "STARTER", 
      desc: "Professional landing page engineered to convert visitors into paying customers.", 
      sub: "Includes 3 months free hosting",
      guarantee: "Conversion rate guarantee",
      bonuses: [
        { name: "SEO Optimization", desc: "Rank higher from day one" },
        { name: "Mobile-First Design", desc: "60% of traffic is mobile" },
        { name: "Contact Form + CRM Setup", desc: "Leads flow directly to you" },
        { name: "Speed Optimization", desc: "Sub-2s load times" },
        { name: "SSL Certificate", desc: "Security that builds trust" },
        { name: "Google Analytics Setup", desc: "Track every visitor" }
      ],
      features: [
        { name: "5 Custom Pages", desc: "Home, About, Services, Contact, FAQ" },
        { name: "Conversion-Focused Design", desc: "Psychology-based layouts that sell" },
        { name: "Basic SEO Setup", desc: "Meta tags, schema, sitemap included" },
        { name: "Contact Forms", desc: "Multi-step forms for better leads" },
        { name: "Google Analytics", desc: "Full tracking implementation" },
        { name: "Social Media Integration", desc: "Connect all your channels" },
        { name: "2 Rounds of Revisions", desc: "We refine until perfect" },
        { name: "48-Hour Turnaround", desc: "Live faster than competitors" }
      ], 
      icon: Sparkles, 
      style: "basic", 
      cta: "Build My Site" 
    },
    { 
      name: "GROWTH", 
      desc: "Full website with CMS, booking system, and blog. Everything a growing business needs.", 
      sub: "Most Popular",
      guarantee: "Launch in 14 days or 20% off",
      bonuses: [
        { name: "CMS Training Session", desc: "Manage content yourself" },
        { name: "Booking System Integration", desc: "Calendly/Cal.com built in" },
        { name: "Google My Business Setup", desc: "Local SEO dominance" },
        { name: "3 Rounds of Revisions", desc: "Perfect every detail" },
        { name: "1 Month Free Support", desc: "We're here post-launch" },
        { name: "Email Newsletter Setup", desc: "Mailchimp/ConvertKit ready" },
        { name: "Live Chat Widget", desc: "Capture leads 24/7" },
        { name: "Performance Audit", desc: "30-day post-launch review" }
      ],
      features: [
        { name: "10 Custom Pages", desc: "Complete site architecture" },
        { name: "Content Management System", desc: "Update content without code" },
        { name: "Advanced SEO Setup", desc: "Technical SEO + content optimization" },
        { name: "Booking/Calendar System", desc: "Automate appointment scheduling" },
        { name: "Blog with Categories", desc: "Build authority with content" },
        { name: "Email Newsletter Integration", desc: "Grow your list automatically" },
        { name: "Custom Animations", desc: "Modern, engaging interactions" },
        { name: "Multi-Language Ready", desc: "Expand to new markets" }
      ], 
      icon: Zap, 
      style: "popular", 
      cta: "Build Platform" 
    },
    { 
      name: "E-COMMERCE", 
      desc: "Complete online store ready to sell from day one. Built for scale.", 
      sub: "Enterprise",
      guarantee: "Revenue-ready from day one",
      bonuses: [
        { name: "Payment Gateway Setup", desc: "Stripe/PayPal configured" },
        { name: "Inventory Management", desc: "Never oversell again" },
        { name: "Email Automation Flows", desc: "Welcome, abandon cart, win-back" },
        { name: "Launch Marketing Support", desc: "30-day growth sprint included" },
        { name: "90-Day Priority Support", desc: "Direct access to dev team" },
        { name: "Product Photography Guide", desc: "Shoot products that sell" },
        { name: "SEO Product Optimization", desc: "Rank in Google Shopping" },
        { name: "Facebook Pixel + GA4", desc: "Track every conversion" }
      ],
      features: [
        { name: "Unlimited Products", desc: "Scale without limits" },
        { name: "Payment Processing", desc: "Stripe, PayPal, Apple Pay, Google Pay" },
        { name: "Inventory & Order Logic", desc: "Automated stock management" },
        { name: "Customer Portal", desc: "Order history, tracking, returns" },
        { name: "Abandoned Cart Recovery", desc: "Recover 15-20% of lost sales" },
        { name: "Multi-Currency Support", desc: "Sell globally, bill locally" },
        { name: "Discount & Coupon System", desc: "Run promotions that convert" },
        { name: "Reviews & Ratings", desc: "Social proof built in" }
      ], 
      icon: Crown, 
      style: "premium", 
      cta: "Launch Store" 
    }
  ],
  ai: [
    { 
      name: "PILOT", 
      desc: "14-day pilot to prove ROI before you commit. Zero risk, maximum clarity.", 
      sub: "Risk-Free Trial",
      guarantee: "Full refund if no ROI shown",
      bonuses: [
        { name: "Full Implementation", desc: "We handle everything" },
        { name: "Team Training Session", desc: "Get your team onboarded" },
        { name: "Performance Report", desc: "Detailed ROI analysis" },
        { name: "No Monthly Lock-in", desc: "Cancel anytime, no questions" },
        { name: "Free Migration Support", desc: "Move from any platform" },
        { name: "Custom Knowledge Base", desc: "Train AI on your business" }
      ],
      features: [
        { name: "1 AI Agent", desc: "Sales, support, or booking specialist" },
        { name: "Lead Capture Bot", desc: "Qualify leads while you sleep" },
        { name: "24/7 Availability", desc: "Never miss a lead again" },
        { name: "CRM Integration", desc: "Syncs with HubSpot, Salesforce, etc." },
        { name: "Custom Knowledge Base", desc: "Trained on your business" },
        { name: "Slack/Teams Notifications", desc: "Real-time alerts for hot leads" },
        { name: "Conversation Analytics", desc: "Understand what customers ask" },
        { name: "Human Handoff", desc: "Seamless escalation when needed" }
      ], 
      icon: Sparkles, 
      style: "basic", 
      cta: "Start Pilot" 
    },
    { 
      name: "GROWTH", 
      desc: "Full AI workforce for sales, support & operations, working beside your team.", 
      sub: "Most Popular",
      guarantee: "Beat your current cost per lead or free",
      bonuses: [
        { name: "Dedicated Success Manager", desc: "Your AI optimization expert" },
        { name: "Weekly Optimization Calls", desc: "Continuous improvement" },
        { name: "Multi-Language Support", desc: "10+ languages included" },
        { name: "Priority Response SLA", desc: "4-hour response guarantee" },
        { name: "Custom Integrations", desc: "Connect to any tool" },
        { name: "Advanced Analytics", desc: "Revenue attribution dashboard" },
        { name: "Voice AI Add-on Ready", desc: "Phone support automation" },
        { name: "Quarterly Strategy Review", desc: "Roadmap your AI expansion" }
      ],
      features: [
        { name: "3 AI Agents", desc: "Sales + Support + Operations covered" },
        { name: "Unlimited Conversations", desc: "No per-message fees" },
        { name: "Advanced Analytics", desc: "Track every metric that matters" },
        { name: "API Access", desc: "Build custom workflows" },
        { name: "Workflow Automation", desc: "Trigger actions automatically" },
        { name: "Multi-Channel", desc: "Website, WhatsApp, Instagram, Email" },
        { name: "Custom Personas", desc: "Match your brand voice perfectly" },
        { name: "A/B Testing", desc: "Optimize conversion rates" }
      ], 
      icon: Zap, 
      style: "popular", 
      cta: "Deploy AI Team" 
    },
    { 
      name: "ENTERPRISE", 
      desc: "Tailored AI solutions for complex enterprise operations. Full department replacement.", 
      sub: "Full Department Replacement",
      guarantee: "SLA-backed performance guarantees",
      bonuses: [
        { name: "Custom LLM Training", desc: "AI trained on your data" },
        { name: "Dedicated Dev Team", desc: "Engineers on your account" },
        { name: "SLA Guarantee (99.9%)", desc: "Uptime you can bank on" },
        { name: "On-Premise Option", desc: "Data stays with you" },
        { name: "Compliance Audit Support", desc: "GDPR, HIPAA, SOC2 ready" },
        { name: "24/7 Priority Support", desc: "Dedicated support team" },
        { name: "Custom Reporting", desc: "Executive dashboards" },
        { name: "Quarterly Business Reviews", desc: "Strategic partnership" }
      ],
      features: [
        { name: "Unlimited Agents", desc: "Scale without limits" },
        { name: "Custom Integrations", desc: "Connect to any enterprise tool" },
        { name: "White-Label Solutions", desc: "Your brand, our technology" },
        { name: "Enterprise Compliance", desc: "GDPR, HIPAA, SOC2 compliant" },
        { name: "24/7 Priority Support", desc: "Dedicated support team" },
        { name: "Dedicated Infrastructure", desc: "Isolated, secure, fast" },
        { name: "Advanced Security", desc: "SSO, audit logs, encryption" },
        { name: "Revenue Guarantee", desc: "Performance-based pricing" }
      ], 
      icon: Crown, 
      style: "premium", 
      cta: "Book Strategy Call" 
    }
  ]
};

function QuoteRequestForm() {
  const [formData, setFormData] = useState({ name: '', email: '', company: '', service: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [sendFailed, setSendFailed] = useState(false);
  const details: LeadDetails = {
    name: formData.name,
    email: formData.email,
    business: formData.company,
    topic: formData.service ? `pricing (${formData.service})` : 'pricing',
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSendFailed(false);
    
    if (!formData.name.trim() || !formData.email.trim()) {
      setError('Please fill in your name and email');
      return;
    }

    setIsSubmitting(true);
    
    try {
      const response = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          ...formData,
          source: 'Pricing Page - Quote Request',
          timestamp: new Date().toISOString()
        })
      });

      if (response.ok) {
        setIsSubmitted(true);
        announceLead('pricing');
      } else {
        setError('Something went wrong. Please try again.');
        setSendFailed(true);
        openWhatsApp(leadWhatsAppUrl(details));
      }
    } catch {
      setError('Connection error. Please try again.');
      setSendFailed(true);
      openWhatsApp(leadWhatsAppUrl(details));
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <m.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className={`${s.form} ${s.thanks}`}
      >
        <div className={s.formTag}>
          <Check />
        </div>
        <h3>Thank You!</h3>
        <p>
          We've received your details. Our team will get back to you within 24 hours with a custom pricing proposal tailored to your needs.
        </p>
        <a 
          href={leadWhatsAppUrl(details)}
          target="_blank"
          rel="noopener noreferrer"
          className={`${s.btn} ${s.yellow}`}
          data-testid="link-whatsapp-thankyou"
        >
          <SiWhatsapp />
          Also send it on WhatsApp
        </a>
      </m.div>
    );
  }

  return (
    <m.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className={s.form}
    >
      <div className={s.formHead}>
        <div className={s.formTag}>
          <MessageCircle />
          Get Your Custom Quote
        </div>
        <h3>Request Pricing</h3>
        <p>Tell us about your needs and we'll send you a tailored proposal.</p>
      </div>

      <form onSubmit={handleSubmit} className={s.fields}>
        <Input
          type="text"
          placeholder="Your Name"
          value={formData.name}
          onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
          className={s.field}
          data-testid="input-quote-name"
        />
        <Input
          type="email"
          placeholder="Work Email"
          value={formData.email}
          onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
          className={s.field}
          data-testid="input-quote-email"
        />
        <Input
          type="text"
          placeholder="Company (Optional)"
          value={formData.company}
          onChange={(e) => setFormData(prev => ({ ...prev, company: e.target.value }))}
          className={s.field}
          data-testid="input-quote-company"
        />
        <Input
          type="text"
          placeholder="Which service are you interested in? (Optional)"
          value={formData.service}
          onChange={(e) => setFormData(prev => ({ ...prev, service: e.target.value }))}
          className={s.field}
          data-testid="input-quote-service"
        />

        {error && <p className={s.err}>{error}</p>}
        {sendFailed && <EnquiryNextSteps details={details} failed className="text-center" />}

        <Button 
          type="submit" 
          disabled={isSubmitting}
          className={`${s.btn} ${s.yellow}`}
          data-testid="button-request-quote"
        >
          {isSubmitting ? (
            <Loader2 className="w-5 h-5 animate-spin" />
          ) : (
            <>
              Request Custom Pricing <ArrowRight className={s.arrow} />
            </>
          )}
        </Button>
      </form>

      <div>
        <a 
          href="https://wa.me/35699263179?text=Hi%20OARC%20Digital%2C%20I%27d%20like%20to%20discuss%20pricing"
          target="_blank"
          rel="noopener noreferrer"
          className={s.wa}
          data-testid="link-whatsapp-quote"
        >
          <SiWhatsapp />
          Or chat with us on WhatsApp
        </a>
      </div>
    </m.div>
  );
}

function FloatingWhatsApp() {
  return (
    <a
      href="https://wa.me/35699263179?text=Hi%20OARC%20Digital%2C%20I%27m%20interested%20in%20your%20services"
      target="_blank"
      rel="noopener noreferrer"
      className={s.float}
      data-testid="button-floating-whatsapp"
    >
      <SiWhatsapp />
      <span>Chat with us</span>
    </a>
  );
}

export default function PageContent() {
  const [activeTab, setActiveTab] = useState<'social' | 'web' | 'ai'>('social');
  const [showQuoteForm, setShowQuoteForm] = useState(false);

  return (
    <Layout navTheme="light">
      <div className={s.page}>
        <div className={s.hero}>

        <div className={`${s.wrap} ${s.head}`}>
          <div className={s.kick}>
            <Rocket /> Breaking the Old Agency Model
          </div>
          <h1>
            Pricing — pay for <em>outcomes, not outputs</em>
          </h1>
          <p>
            Every package custom-tailored to your business. More value, faster delivery, measurable results.
          </p>
          <p>
            Every quote comes from one team at our <Link href="/" data-testid="link-home-context">full-service marketing agency in Malta</Link>.
          </p>
        </div>

        <div className={`${s.wrap} ${s.narrow}`} data-testid="section-price-summary">
          <div className={s.prices}>
            <div className={`${s.price} ${s.priceInk}`}>
              <p className={s.tag}>Campaign offer</p>
              <p className={s.num}>
                €500 <span>a month</span>
              </p>
              <p className={s.line}>
                Your whole social marketing team. No contract.
              </p>
              <Link
                href="/aeo/digital-marketing-agency-malta"
                className={`${s.btn} ${s.yellow}`}
                data-testid="link-price-campaign"
              >
                See what you get <ArrowRight className={s.arrow} />
              </Link>
            </div>

            <div className={`${s.price} ${s.priceWhite}`}>
              <p className={s.tag}>Everything else</p>
              <p className={s.num}>Custom price</p>
              <p className={s.line}>Priced to the job, after a consultation call.</p>
              <ul className={s.list}>
                {[
                  "Creative work: brand, design, ads",
                  "AI automation and AI staff",
                  "Custom-built websites, apps and systems",
                  "Video shoots: we come and film for you",
                  "A mix of everything",
                ].map((item) => (
                  <li key={item}>
                    <Check />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <a
                href={bookingUrl("/pricing")}
                target="_blank"
                rel="noopener noreferrer"
                className={`${s.btn} ${s.ink}`}
                data-testid="link-price-custom-call"
              >
                <Calendar /> Book a consultation call
              </a>
            </div>
          </div>
        </div>

        </div>

        <div className={s.wrap}>
          <div className={s.reasons}>
            {valueProps.map((prop, i) => (
              <div key={i} className={s.reason}>
                <div className={s.dot}>
                  <prop.icon />
                </div>
                <h3>{prop.title}</h3>
                <p>{prop.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className={s.wrap}>

          <div className={s.tabs}>
            <div>
              {pricingCategories.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setActiveTab(cat.id as 'social' | 'web' | 'ai')}
                  className={`${s.tab} ${activeTab === cat.id ? s.tabOn : ''}`}
                  data-testid={`tab-${cat.id}`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          <div className={s.plans}>
              {pricingData[activeTab].map((plan) => {
                const Icon = plan.icon;
                const isPopular = plan.style === 'popular';
                const isPremium = plan.style === 'premium';

                return (
                  <div
                    key={`${activeTab}-${plan.name}`}
                    className={`${s.plan} ${isPopular ? s.popular : ''} ${isPremium ? s.premium : ''}`}
                    data-testid={`card-${plan.name.toLowerCase()}`}
                  >
                    <div className={s.planTop}>
                      <div className={s.ico}>
                        <Icon />
                      </div>
                      {isPopular && <div className={s.badge}>Most Popular</div>}
                      {isPremium && <Crown className={s.crown} />}
                    </div>

                    <h3>{plan.name}</h3>
                    <p className={s.desc}>{plan.desc}</p>
                    <p className={s.sub}>{plan.sub}</p>

                    <button
                      onClick={() => setShowQuoteForm(true)}
                      className={s.ask}
                      data-testid={`button-request-price-${plan.name.toLowerCase()}`}
                    >
                      <b><MessageCircle /> Request Pricing</b>
                      <span>We'll send you a tailored quote</span>
                    </button>

                    {plan.guarantee && (
                      <div className={s.guarantee}>
                        <Shield />
                        {plan.guarantee}
                      </div>
                    )}

                    <a
                      href={`https://wa.me/35699263179?text=Hi%20OARC%20Digital%2C%20I%27m%20interested%20in%20the%20${encodeURIComponent(plan.name)}%20package`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${s.btn} ${isPopular ? s.yellow : isPremium ? s.ink : s.line1}`}
                      data-testid={`cta-${plan.name.toLowerCase()}`}
                    >
                      <SiWhatsapp />
                      {plan.cta}
                    </a>

                    <h4 className={s.inc}>What's Included</h4>
                    <div className={s.feats}>
                      {plan.features.map((feature, idx) => (
                        <div key={idx} className={s.feat}>
                          <Check />
                          <div>
                            <b>{feature.name}</b>
                            <p>{feature.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className={s.bonus}>
                      <h4><Gift /> Exclusive Bonuses</h4>
                      <div className={s.feats}>
                        {plan.bonuses.map((bonus, idx) => (
                          <div key={idx} className={s.feat}>
                            <Star fill="currentColor" />
                            <div>
                              <b>{bonus.name}</b>
                              <p>{bonus.desc}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
          </div>

          <div className={s.quote}>
            <div className={s.dot}>
              <MessageCircle />
            </div>
            <h3>Get your custom pricing</h3>
            <p>Fill the form and our team will get back to you within 24 hours</p>
            <Button
              onClick={() => setShowQuoteForm(true)}
              className={`${s.btn} ${s.ink}`}
              data-testid="button-request-quote-main"
            >
              Request Pricing <ArrowRight className={s.arrow} />
            </Button>
          </div>

          <div className={s.sure}>
            <h2>Still not sure which package fits?</h2>
            <p>
              We customize every package to your specific industry, goals, and budget. 
              <span> No two clients get the same solution.</span>
            </p>
            <div className={s.acts}>
              <a
                href="https://wa.me/35699263179?text=Hi%20OARC%20Digital%2C%20I%27d%20like%20a%20custom%20quote"
                target="_blank"
                rel="noopener noreferrer"
                className={`${s.btn} ${s.yellow}`}
                data-testid="button-custom-quote"
              >
                <SiWhatsapp />
                Get Custom Quote
              </a>
              <Link href="/contact">
                <Button variant="outline" className={`${s.btn} ${s.lineWhite}`}>
                  Book Strategy Call
                </Button>
              </Link>
            </div>
          </div>

        </div>

        <FloatingWhatsApp />

      {/* Service quick-links */}
      <section className={s.more} data-testid="section-services">
        <div className={`${s.wrap} ${s.narrow}`}>
          <h2>Explore specific services</h2>
          <p className={s.lead}>Pricing above covers each of these areas — click through for detailed scope and deliverables.</p>
          <div className={s.cards}>
            <Link href="/services/social-media-creative-management" className={s.card} data-testid="link-pricing-social">
              <div>Creative</div>
              <h3>Social Media Creative</h3>
              <p>Strategy, content creation, and community management.</p>
            </Link>
            <Link href="/services/paid-advertising" className={s.card} data-testid="link-pricing-paid">
              <div>Paid</div>
              <h3>Paid Advertising</h3>
              <p>Meta, Google, and programmatic campaigns with full reporting.</p>
            </Link>
            <Link href="/services/ai-consulting" className={s.card} data-testid="link-pricing-ai">
              <div>AI</div>
              <h3>AI Consulting</h3>
              <p>Custom AI implementation scoped to your specific operations.</p>
            </Link>
          </div>
        </div>
      </section>

      <AnimatePresence>
        {showQuoteForm && (
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
            onClick={() => setShowQuoteForm(false)}
          >
            <m.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <QuoteRequestForm />
            </m.div>
          </m.div>
        )}
      </AnimatePresence>
      </div>
    </Layout>
  );
}