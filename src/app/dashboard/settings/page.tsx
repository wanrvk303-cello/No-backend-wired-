"use client";

import { useState } from "react";
import { Header, Footer } from "@/components/layout";
import { ProfileSidebar } from "@/components/dashboard";
import { User, Mail, Phone, Save } from "lucide-react";

export default function SettingsPage() {
  const [name, setName] = useState("Alex Rivera");
  const [email, setEmail] = useState("alex@example.com");
  const [phone, setPhone] = useState("+1 (555) 123-4567");
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    // TODO: Integrate with InsForge
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsSaving(false);
  };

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
                Settings
              </h1>

              <form onSubmit={handleSave} className="space-y-6">
                {/* Profile Section */}
                <div className="glass rounded-xl p-6">
                  <h2 className="font-display font-semibold text-lg text-on-surface mb-4">
                    Profile Information
                  </h2>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-display font-semibold text-on-surface-variant uppercase tracking-wider mb-2">
                        Full Name
                      </label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-on-surface-variant" />
                        <input
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="glass-input w-full pl-10"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-display font-semibold text-on-surface-variant uppercase tracking-wider mb-2">
                        Email
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-on-surface-variant" />
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="glass-input w-full pl-10"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-display font-semibold text-on-surface-variant uppercase tracking-wider mb-2">
                        Phone
                      </label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-on-surface-variant" />
                        <input
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="glass-input w-full pl-10"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Save Button */}
                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={isSaving}
                    className="btn-primary flex items-center gap-2"
                  >
                    <Save className="w-4 h-4" />
                    {isSaving ? "Saving..." : "Save Changes"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
