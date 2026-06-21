"use client";

import { Header, Footer } from "@/components/layout";
import { ProfileSidebar } from "@/components/dashboard";
import { Tag, Star, Gift, TrendingUp } from "lucide-react";

const rewards = [
  {
    id: "1",
    title: "10% Off Next Booking",
    description: "Use code SAVE10 for your next flight booking",
    points: 1000,
    expires: "Dec 31, 2024",
  },
  {
    id: "2",
    title: "Free Seat Upgrade",
    description: "Upgrade to premium economy on any domestic flight",
    points: 2500,
    expires: "Jan 15, 2025",
  },
  {
    id: "3",
    title: "Priority Boarding",
    description: "Skip the line with priority boarding on your next trip",
    points: 500,
    expires: "Nov 30, 2024",
  },
];

export default function RewardsPage() {
  return (
    <>
      <Header isLoggedIn />
      <main className="flex-1 py-8 px-4">
        <div className="max-w-container mx-auto">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar */}
            <div className="lg:w-64 flex-shrink-0">
              <ProfileSidebar />
            </div>

            {/* Main Content */}
            <div className="flex-1">
              <h1 className="text-headline-lg font-display font-semibold text-on-surface mb-6">
                Rewards
              </h1>

              {/* Points Summary */}
              <div className="glass-raised rounded-xl p-6 mb-8">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-primary-100 flex items-center justify-center">
                    <Star className="w-7 h-7 text-primary-600" />
                  </div>
                  <div>
                    <div className="text-sm text-on-surface-variant">Available Points</div>
                    <div className="font-display font-bold text-3xl text-primary-600">
                      5,800
                    </div>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-white/20 grid grid-cols-3 gap-4">
                  <div className="text-center">
                    <TrendingUp className="w-5 h-5 text-secondary-500 mx-auto mb-1" />
                    <div className="font-display font-semibold text-on-surface">12,400</div>
                    <div className="text-caption text-on-surface-variant">Total Earned</div>
                  </div>
                  <div className="text-center">
                    <Gift className="w-5 h-5 text-primary-600 mx-auto mb-1" />
                    <div className="font-display font-semibold text-on-surface">6,600</div>
                    <div className="text-caption text-on-surface-variant">Redeemed</div>
                  </div>
                  <div className="text-center">
                    <Tag className="w-5 h-5 text-secondary-500 mx-auto mb-1" />
                    <div className="font-display font-semibold text-on-surface">3</div>
                    <div className="text-caption text-on-surface-variant">Active Rewards</div>
                  </div>
                </div>
              </div>

              {/* Available Rewards */}
              <h2 className="font-display font-semibold text-lg text-on-surface mb-4">
                Available Rewards
              </h2>
              <div className="space-y-4">
                {rewards.map((reward) => (
                  <div
                    key={reward.id}
                    className="glass rounded-xl p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4"
                  >
                    <div className="w-12 h-12 rounded-full bg-primary-100 flex items-center justify-center flex-shrink-0">
                      <Gift className="w-6 h-6 text-primary-600" />
                    </div>
                    <div className="flex-1">
                      <div className="font-display font-semibold text-on-surface">
                        {reward.title}
                      </div>
                      <div className="text-sm text-on-surface-variant">
                        {reward.description}
                      </div>
                      <div className="text-caption text-on-surface-variant mt-1">
                        Expires: {reward.expires}
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="text-right">
                        <div className="font-display font-semibold text-primary-600">
                          {reward.points.toLocaleString()} pts
                        </div>
                      </div>
                      <button className="btn-primary text-sm py-2 px-4">
                        Redeem
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
