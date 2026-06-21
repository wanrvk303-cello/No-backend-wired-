"use client";

import { Header, Footer } from "@/components/layout";
import { Plane, Clock, MapPin, Users, Star, Globe, Award, Shield, Heart } from "lucide-react";

const pressReleases = [
  {
    id: "1",
    title: "SkyBook Reaches 2 Million Users Milestone",
    date: "December 2024",
    excerpt: "Our platform continues to grow as travelers discover better deals on flights.",
  },
  {
    id: "2",
    title: "SkyBook Partners with Major Airlines",
    date: "November 2024",
    excerpt: "New partnerships expand our network to over 200 airlines worldwide.",
  },
  {
    id: "3",
    title: "SkyBook Launches Mobile App",
    date: "October 2024",
    excerpt: "Book flights on the go with our new iOS and Android apps.",
  },
];

const awards = [
  { year: "2024", title: "Best Travel App", organization: "TechCrunch Awards" },
  { year: "2024", title: "Top Startup to Watch", organization: "Forbes" },
  { year: "2023", title: "Best User Experience", organization: "Webby Awards" },
];

export default function PressPage() {
  return (
    <>
      <Header />
      <main className="flex-1 py-12 px-4">
        <div className="max-w-container mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-headline-lg font-display font-semibold text-on-surface mb-4">
              Press & Media
            </h1>
            <p className="text-body-lg text-on-surface-variant max-w-2xl mx-auto">
              Stay updated with the latest news and announcements from SkyBook.
            </p>
          </div>

          {/* Press Releases */}
          <h2 className="font-display font-semibold text-xl text-on-surface mb-6">
            Latest News
          </h2>
          <div className="space-y-4 mb-12">
            {pressReleases.map((release) => (
              <div
                key={release.id}
                className="glass rounded-xl p-6 hover:shadow-glass-hover transition-all cursor-pointer"
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-caption text-on-surface-variant">
                    {release.date}
                  </span>
                </div>
                <h3 className="font-display font-semibold text-lg text-on-surface mb-2">
                  {release.title}
                </h3>
                <p className="text-body-md text-on-surface-variant">
                  {release.excerpt}
                </p>
              </div>
            ))}
          </div>

          {/* Awards */}
          <h2 className="font-display font-semibold text-xl text-on-surface mb-6">
            Awards & Recognition
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {awards.map((award) => (
              <div key={award.title} className="glass rounded-xl p-6 text-center">
                <Award className="w-10 h-10 text-primary-600 mx-auto mb-3" />
                <div className="text-caption text-on-surface-variant mb-1">
                  {award.year}
                </div>
                <h3 className="font-display font-semibold text-on-surface mb-1">
                  {award.title}
                </h3>
                <div className="text-sm text-on-surface-variant">
                  {award.organization}
                </div>
              </div>
            ))}
          </div>

          {/* Media Contact */}
          <div className="glass rounded-xl p-8 text-center">
            <h2 className="font-display font-semibold text-xl text-on-surface mb-4">
              Media Inquiries
            </h2>
            <p className="text-body-md text-on-surface-variant mb-6">
              For press inquiries, please contact our media team.
            </p>
            <a href="mailto:press@skybook.com" className="btn-primary inline-flex items-center gap-2">
              press@skybook.com
            </a>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
