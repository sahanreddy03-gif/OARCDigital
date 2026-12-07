"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Clock, ArrowRight, BookOpen } from "lucide-react";
import Link from "next/link";
import s from "@/components/homeLower.module.css";

// Article titles and excerpts stay in English: the articles themselves are in English.
const blogPosts = [
  {
    id: "restaurant-marketing-malta",
    category: "Tkabbir tad-dħul",
    title: "Restaurant Marketing in Malta: What the Top Venues Do Differently",
    excerpt: "Why some Malta restaurants are always full and others struggle — the marketing strategies and operational decisions that separate them.",
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&h=400&fit=crop&q=80",
    readTime: "Qari ta' 13-il minuta",
    date: "1 ta' Marzu 2026"
  },
  {
    id: "ai-marketing-malta",
    category: "Marketing bl-AI",
    title: "AI Marketing in Malta: What's Actually Useful for Your Business Right Now",
    excerpt: "Beyond the hype — the AI marketing tools saving Malta businesses real time and money in 2026.",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=400&fit=crop&q=80",
    readTime: "Qari ta' 12-il minuta",
    date: "1 ta' Marzu 2026"
  },
  {
    id: "social-media-management-cost-malta",
    category: "Tkabbir tad-dħul",
    title: "How Much Does Social Media Management Cost in Malta? (2026 Guide)",
    excerpt: "Real pricing for social media management in Malta — freelancers vs agencies, what you actually get, and how to know if you are being overcharged.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop&q=80",
    readTime: "Qari ta' 12-il minuta",
    date: "20 ta' Marzu 2026"
  }
];

export default function BlogPreviewSection() {
  return (
    <section
      className={`${s.blog} py-16 md:py-24 lg:py-32 bg-background`}
      data-testid="section-blog-preview"
    >
      <div className="container mx-auto px-6 md:px-8 lg:px-10 max-w-7xl">

        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10 md:mb-14">
          <div>
            <div className={s.tag}>
              <BookOpen />
              <span>Mill-blog tagħna</span>
            </div>
            <h2 className="font-bold font-display">
              L-aħħar <span className="italic font-serif">artikli</span>
            </h2>
          </div>
          <Link href="/blog" hrefLang="en">
            <Button variant="outline" className={s.all} data-testid="button-view-all-blog">
              Ara l-artikli kollha
              <ArrowRight />
            </Button>
          </Link>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {blogPosts.map((post) => (
            <Link key={post.id} href={`/blog/${post.id}`} hrefLang="en" className={s.post}>
              <Card
                className={s.card}
                data-testid={`blog-card-${post.id}`}
              >
                <div className={s.pic}>
                  <img
                    src={post.image}
                    alt={post.title}
                    lang="en"
                    loading="lazy"
                  />
                  <div className={s.cat} data-testid={`blog-category-${post.id}`}>{post.category}</div>
                </div>

                <div className={s.body}>
                  <div className={s.meta}>
                    <span>{post.date}</span>
                    <span>
                      <Clock />
                      {post.readTime}
                    </span>
                  </div>

                  <h3
                    lang="en"
                    data-testid={`blog-title-${post.id}`}
                  >
                    {post.title}
                  </h3>

                  <p
                    lang="en"
                    data-testid={`blog-excerpt-${post.id}`}
                  >
                    {post.excerpt}
                  </p>

                  <span className={s.read}>
                    Aqra l-artiklu
                    <ArrowRight />
                  </span>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
