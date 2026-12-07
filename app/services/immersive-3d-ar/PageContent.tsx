"use client";

import { useEffect } from "react";
import Link from 'next/link';
import { Box as BoxIcon, Smartphone, Glasses, Package, Layers, Sparkles, CheckCircle2, Eye, Zap, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollableCards } from "@/components/ui/scrollable-cards";
import Layout from "@/components/layout/Layout";
import { creativeServicesSEO } from "@/data/seoMetadata";
import { createServiceSchema } from "@/utils/structuredData";
const heroImage = "/attached_assets/stock_images/virtual_reality_vr_h_6d01f361.jpg";
import FAQSection, { FAQItem } from '@/components/FAQSection';
import RelatedServices from "@/components/RelatedServices";
import s from "./page.module.css";

const immersive3DFAQs: FAQItem[] = [
  { question: "What 3D and AR services do you offer?", answer: "3D product visualization, AR experiences, virtual showrooms, interactive configurators, and immersive brand experiences." },
  { question: "What industries benefit from 3D/AR?", answer: "E-commerce, real estate, manufacturing, retail, education, and events. Any industry where seeing is believing." },
  { question: "How long does 3D development take?", answer: "Simple 3D models take 1-2 weeks. Complete AR experiences typically require 4-8 weeks." },
  { question: "What makes OARC's 3D/AR different?", answer: "Marketing-focused immersive experiences. We create 3D that drives engagement and conversions, not just looks impressive." },
  { question: "What platforms do AR experiences work on?", answer: "Web-based AR works on any smartphone browser. No app download required for your customers." },
  { question: "Can we update 3D products ourselves?", answer: "Yes, we build systems where you can swap textures, colors, and configurations without technical skills." },
  { question: "What is the investment for 3D/AR?", answer: "Our 3D and AR packages are tailored to your project scope and complexity. Contact us for a custom quote." },
  { question: "Do you provide hosting for 3D assets?", answer: "Yes, we offer optimized CDN hosting for 3D assets ensuring fast loading and smooth performance globally." }
];

export default function Immersive3DAR() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <Layout>
      <div className={`${s.page} ${s.sand}`}>
      {/* Hero Section with Real Image */}
      <section className={s.hero}>
        <div className={s.heroPic}>
          <img 
            src={heroImage}
            alt="Virtual reality and immersive 3D experiences"
            className="w-full h-full object-cover"
          />
          <div className={s.fade}></div>
        </div>
        <div className={s.heroCopy}>
          <h1 className={s.h1}>
            Step into the <span className={`${s.em} ${s.hi}`}>next dimension</span>
          </h1>
          <p className={s.lede}>
            3D product modeling, AR try-on experiences, virtual showrooms, and immersive web design. We build interactive experiences that engage customers, reduce returns, and drive conversions—bringing your products to life before they buy.
          </p>
          <div className={s.ctas}>
            <Button size="lg" className={`${s.btn} no-default-hover-elevate no-default-active-elevate`} data-testid="button-get-started">
              Explore 3D & AR
            </Button>
            <Button size="lg" variant="outline" className={`${s.btn2} no-default-hover-elevate no-default-active-elevate`} data-testid="button-view-demos">
              View Live Demos
            </Button>
          </div>
        </div>
      </section>

      {/* Trusted By */}
      <section className={s.strip}>
        <div>
          <div className={s.cap}>
            Building immersive experiences for leading brands
          </div>
          <div className={s.names}>
            {['E-commerce Brands', 'Real Estate Firms', 'Furniture Retailers', 'Automotive', 'Museums & Galleries', 'Architecture Firms'].map((type, i) => (
              <div key={i}>{type}</div>
            ))}
          </div>
        </div>
      </section>

      <section className={`${s.sec} ${s.flush}`}>
        <div>
          <div className={s.panel}>
            <div>
              <div className={s.tag}>CASE STUDY</div>
              <h3>
                How AR try-on reduced returns by 38% for a furniture retailer
              </h3>
              <div className={s.stats}>
                <div>
                  <div className={s.big}>38% reduction</div>
                  <div className={s.small}>In product returns and exchanges</div>
                </div>
                <div>
                  <div className={s.big}>3.2x increase</div>
                  <div className={s.small}>In average time spent on product pages</div>
                </div>
                <div>
                  <div className={s.big}>156% ROI</div>
                  <div className={s.small}>Within 6 months of launch</div>
                </div>
              </div>
              <p>
                A high-end furniture retailer was struggling with a 22% return rate due to size and style mismatches. We developed WebAR "see it in your space" experiences for their top 200 SKUs, allowing customers to visualize furniture in their actual rooms before purchasing. The results were immediate: returns dropped 38%, conversion rates increased 27%, and average order value grew 15%. Customers who used AR were 2.7x more likely to complete a purchase.
              </p>
              <div className={s.chips}>
                {['WebAR Development', '3D Modeling', 'Product Visualization', 'iOS/Android Compatible', 'Real-time Rendering'].map((tag, i) => (
                  <span key={i}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3D & AR Services */}
      <section className={s.services}>
        <div className={s.head}>
          <div className={s.tag}>3D & AR SERVICES</div>
          <h2 className={s.h2}>
            From concept. <span className={s.em}>To reality.</span>
          </h2>
          <p className={s.p}>
            Photorealistic 3D models, interactive AR experiences, and immersive web applications
          </p>
        </div>

        <div className={s.carousel}>
          <ScrollableCards className={s.track}>
            {[
              { 
                name: "3D Product Modeling", 
                desc: "Photorealistic 3D models for e-commerce, marketing, web experiences. Interactive 360° views, zoom, color variants.",
                icon: BoxIcon,
                features: ["360° rotation", "Color variants", "Zoom & detail", "WebGL optimized"]
              },
              { 
                name: "AR Try-On Experiences", 
                desc: "Virtual try-on for furniture, fashion, cosmetics, eyewear. iOS/Android AR apps, WebAR for browsers.",
                icon: Smartphone,
                features: ["See in your space", "Virtual try-on", "WebAR (browser)", "iOS/Android apps"]
              },
              { 
                name: "Virtual Showrooms", 
                desc: "Immersive 3D spaces for product exploration. Virtual stores, car configurators, real estate tours.",
                icon: Package,
                features: ["Virtual tours", "Product configurators", "VR headset compatible", "Interactive navigation"]
              },
              { 
                name: "3D Animation & Walkthroughs", 
                desc: "Product reveals, exploded views, assembly animations. Architectural walkthroughs, interior tours.",
                icon: Layers,
                features: ["Product reveals", "Exploded views", "Assembly guides", "Architectural tours"]
              },
              { 
                name: "WebGL Experiences", 
                desc: "Interactive 3D web experiences using Three.js, Babylon.js. Gamified product configurators, interactive storytelling.",
                icon: Sparkles,
                features: ["Product configurators", "Interactive storytelling", "Data visualization", "Custom WebGL"]
              },
              { 
                name: "VR & Metaverse Content", 
                desc: "Virtual reality experiences for Oculus, Meta Quest, WebXR. Metaverse activations, virtual events, branded spaces.",
                icon: Glasses,
                features: ["VR experiences", "Metaverse activations", "Virtual events", "WebXR compatible"]
              },
            ].map((service, i) => (
              <div key={i} className={s.slide} data-testid={`card-service-${i}`}>
                <div className={s.card}>
                  <div className={s.cardTop}>
                    <service.icon />
                  </div>
                  <div className={s.cardBody}>
                    <h3>{service.name}</h3>
                    <p>{service.desc}</p>
                    <div className={s.ticks}>
                      {service.features.map((feature, j) => (
                        <div key={j}>
                          <CheckCircle2 />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </ScrollableCards>
        </div>
      </section>

      {/* Our Process */}
      <section className={`${s.sec} ${s.dark}`}>
        <div>
          <div className={s.head}>
            <h2 className={s.h2}>
              How we work: <span className={`${s.em} ${s.hi}`}>Concept to immersive reality</span>
            </h2>
            <p className={s.p}>
              From initial 3D models to fully interactive AR experiences
            </p>
          </div>

          <div className={s.steps}>
            {[
              { step: "01", title: "Asset Collection & Modeling", desc: "We start with product photos, CAD files, or physical samples. Our 3D artists create photorealistic models with accurate textures, materials, and lighting. Every detail matters—from fabric weave to surface reflections." },
              { step: "02", title: "Interactive Development", desc: "Transform static 3D models into interactive experiences. 360° rotation, color variants, zoom capabilities, AR placement. Optimize for fast loading and smooth interactions across all devices and browsers." },
              { step: "03", title: "Testing & Deployment", desc: "Rigorous testing on iOS, Android, desktop browsers, VR headsets. Performance optimization, cross-device compatibility, analytics integration. We don't launch until it's flawless across every platform." },
            ].map((item, i) => (
              <div key={i} className={s.step} data-testid={`step-${i}`}>
                <div className={s.num}>{item.step}</div>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who This Service Is For */}
      <section className={`${s.sec} ${s.tint}`}>
        <div>
          <div className={s.head}>
            <div className={s.tag}>WHO THIS IS FOR</div>
            <h2 className={s.h2}>
              Perfect for <span className={s.em}>innovative brands</span>
            </h2>
          </div>

          <div className={s.grid3}>
            <div className={s.tile} data-testid="use-case-ecommerce">
              <h3>E-commerce & Retail</h3>
              <p>
                Reduce returns and increase conversions with AR try-on. Let customers visualize products in their space before buying.
              </p>
              <ul className={s.ticks}>
                <li>
                  <CheckCircle2 />
                  <span>AR product visualization</span>
                </li>
                <li>
                  <CheckCircle2 />
                  <span>Virtual try-on experiences</span>
                </li>
                <li>
                  <CheckCircle2 />
                  <span>360° product views</span>
                </li>
              </ul>
            </div>

            <div className={s.tile} data-testid="use-case-furniture">
              <h3>Furniture & Home Decor</h3>
              <p>
                Help customers visualize furniture in their homes. AR placement experiences that reduce returns and boost confidence.
              </p>
              <ul className={s.ticks}>
                <li>
                  <CheckCircle2 />
                  <span>"See it in your space" AR</span>
                </li>
                <li>
                  <CheckCircle2 />
                  <span>Room planning tools</span>
                </li>
                <li>
                  <CheckCircle2 />
                  <span>3D product configurators</span>
                </li>
              </ul>
            </div>

            <div className={s.tile} data-testid="use-case-realestate">
              <h3>Real Estate & Architecture</h3>
              <p>
                Showcase properties with immersive virtual tours. 3D walkthroughs that engage buyers and drive qualified leads.
              </p>
              <ul className={s.ticks}>
                <li>
                  <CheckCircle2 />
                  <span>Virtual property tours</span>
                </li>
                <li>
                  <CheckCircle2 />
                  <span>Architectural visualizations</span>
                </li>
                <li>
                  <CheckCircle2 />
                  <span>Interactive floor plans</span>
                </li>
              </ul>
            </div>

            <div className={s.tile} data-testid="use-case-automotive">
              <h3>Automotive</h3>
              <p>
                Let customers explore and configure vehicles in 3D. Interactive car configurators and virtual showrooms.
              </p>
              <ul className={s.ticks}>
                <li>
                  <CheckCircle2 />
                  <span>3D vehicle configurators</span>
                </li>
                <li>
                  <CheckCircle2 />
                  <span>Virtual test drives</span>
                </li>
                <li>
                  <CheckCircle2 />
                  <span>Feature exploration tools</span>
                </li>
              </ul>
            </div>

            <div className={s.tile} data-testid="use-case-fashion">
              <h3>Fashion & Accessories</h3>
              <p>
                Virtual try-on for glasses, jewelry, clothing. AR experiences that increase engagement and reduce returns.
              </p>
              <ul className={s.ticks}>
                <li>
                  <CheckCircle2 />
                  <span>Virtual try-on (glasses, jewelry)</span>
                </li>
                <li>
                  <CheckCircle2 />
                  <span>Fit & sizing visualization</span>
                </li>
                <li>
                  <CheckCircle2 />
                  <span>Style recommendations</span>
                </li>
              </ul>
            </div>

            <div className={s.tile} data-testid="use-case-education">
              <h3>Education & Museums</h3>
              <p>
                Create immersive learning experiences. Virtual exhibits, interactive 3D models, and educational VR content.
              </p>
              <ul className={s.ticks}>
                <li>
                  <CheckCircle2 />
                  <span>Virtual museum tours</span>
                </li>
                <li>
                  <CheckCircle2 />
                  <span>Interactive 3D models</span>
                </li>
                <li>
                  <CheckCircle2 />
                  <span>Educational VR experiences</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className={`${s.sec} ${s.dark}`}>
        <div>
          <div className={s.head}>
            <div className={s.tag}>ENHANCE YOUR EXPERIENCE</div>
            <h2 className={s.h2}>
              Combine with <span className={`${s.em} ${s.hi}`}>complementary services</span>
            </h2>
            <p className={s.p}>
              3D and AR work best as part of a complete digital experience strategy.
            </p>
          </div>

          <div className={s.links3}>
            <Link href="/services/web-design">
              <div className={s.linkCard} data-testid="related-service-web">
                <div className={s.linkTop}>
                  <h3>Web Design & Development</h3>
                  <ArrowRight />
                </div>
                <p>
                  Integrate 3D and AR experiences into beautiful, high-performing websites. Seamless user experiences.
                </p>
              </div>
            </Link>

            <Link href="/services/paid-advertising">
              <div className={s.linkCard} data-testid="related-service-paid">
                <div className={s.linkTop}>
                  <h3>Paid Advertising</h3>
                  <ArrowRight />
                </div>
                <p>
                  Drive traffic to your 3D and AR experiences. Showcase immersive content in high-impact ad campaigns.
                </p>
              </div>
            </Link>

            <Link href="/services/social-media-creative-management">
              <div className={s.linkCard} data-testid="related-service-creative-pillar">
                <div className={s.linkTop}>
                  <h3>Creative Production</h3>
                  <ArrowRight />
                </div>
                <p>
                  Create marketing assets that showcase your 3D and AR experiences. Video demos and social content.
                </p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <div className={s.faq}>
        <FAQSection faqs={immersive3DFAQs} title="Frequently Asked Questions" subtitle="Everything you need to know about 3D and AR" schemaId="faq-3d-ar" />
      </div>

      {/* CTA */}
      <section className={s.end}>
        <div>
          <h2>
            Ready to build immersive experiences?
          </h2>
          <p>
            Let's create 3D and AR experiences that captivate customers, reduce returns, and drive conversions. Interactive product visualization that sells.
          </p>
          <div className={s.ctas}>
            <Button size="lg" className={`${s.btn} no-default-hover-elevate no-default-active-elevate`} data-testid="button-cta-primary">
              Start Your Project
            </Button>
            <Button size="lg" variant="outline" className={`${s.btn2} no-default-hover-elevate no-default-active-elevate`} data-testid="button-cta-secondary">
              See Live Demos
            </Button>
          </div>
        </div>
      </section>

      <div className={s.related}>
        <RelatedServices slug="/services/immersive-3d-ar" />
      </div>
      </div>
    </Layout>
  );
}
