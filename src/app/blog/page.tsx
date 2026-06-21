"use client";

import { useState } from "react";
import { Header, Footer } from "@/components/layout";
import { SearchInput, Pagination } from "@/components/ui";
import { Plane, Clock, MapPin, Users, Star } from "lucide-react";

const articles = [
  {
    id: "1",
    title: "10 Tips for First-Time Flyers",
    excerpt: "Everything you need to know before your first flight.",
    category: "Travel Tips",
    readTime: "5 min read",
    date: "Dec 10, 2024",
  },
  {
    id: "2",
    title: "How to Find Cheap Flights",
    excerpt: "Secrets to scoring the best deals on airfare.",
    category: "Budget Travel",
    readTime: "7 min read",
    date: "Dec 8, 2024",
  },
  {
    id: "3",
    title: "Best Travel Apps for 2024",
    excerpt: "Essential apps every traveler should have.",
    category: "Technology",
    readTime: "4 min read",
    date: "Dec 5, 2024",
  },
  {
    id: "4",
    title: "Pack Light: The Ultimate Guide",
    excerpt: "Master the art of packing light for any trip.",
    category: "Packing",
    readTime: "6 min read",
    date: "Dec 3, 2024",
  },
  {
    id: "5",
    title: "Understanding Airline Loyalty Programs",
    excerpt: "Maximize your miles and earn free flights.",
    category: "Rewards",
    readTime: "8 min read",
    date: "Dec 1, 2024",
  },
  {
    id: "6",
    title: "Travel Safety Tips",
    excerpt: "Stay safe and secure on your adventures.",
    category: "Safety",
    readTime: "5 min read",
    date: "Nov 28, 2024",
  },
];

export default function BlogPage() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const filteredArticles = articles.filter(
    (article) =>
      article.title.toLowerCase().includes(search.toLowerCase()) ||
      article.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <Header />
      <main className="flex-1 py-12 px-4">
        <div className="max-w-container mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-headline-lg font-display font-semibold text-on-surface mb-4">
              Travel Blog
            </h1>
            <p className="text-body-lg text-on-surface-variant max-w-2xl mx-auto">
              Tips, guides, and inspiration for your next adventure.
            </p>
          </div>

          {/* Search */}
          <div className="max-w-md mx-auto mb-12">
            <SearchInput
              value={search}
              onChange={setSearch}
              placeholder="Search articles..."
            />
          </div>

          {/* Articles Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {filteredArticles.map((article) => (
              <article
                key={article.id}
                className="glass-raised rounded-xl overflow-hidden hover:shadow-glass-hover transition-all cursor-pointer"
              >
                <div className="h-48 bg-surface-container" />
                <div className="p-5">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="chip-primary text-xs">{article.category}</span>
                    <span className="text-caption text-on-surface-variant">
                      {article.readTime}
                    </span>
                  </div>
                  <h3 className="font-display font-semibold text-lg text-on-surface mb-2">
                    {article.title}
                  </h3>
                  <p className="text-sm text-on-surface-variant mb-3">
                    {article.excerpt}
                  </p>
                  <div className="text-caption text-on-surface-variant">
                    {article.date}
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Pagination */}
          <div className="flex justify-center">
            <Pagination
              currentPage={page}
              totalPages={3}
              onPageChange={setPage}
            />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
