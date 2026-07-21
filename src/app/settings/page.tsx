"use client";

import { useState } from "react";
import { useTheme } from "@/app/providers";
import { Moon, Sun, Download, User, BookOpen } from "lucide-react";

export default function SettingsPage() {
  const { theme, toggleTheme } = useTheme();
  const [readingPreferences, setReadingPreferences] = useState({
    showSpoilers: false,
    preferredReadingOrder: "publication",
    includeSpinOffs: true,
  });

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold">Settings</h1>
      <p className="mt-2 text-muted-foreground">
        Manage your account and reading preferences
      </p>

      <div className="mt-8 space-y-6">
        {/* Profile */}
        <section className="rounded-lg border border-border bg-card p-6">
          <div className="flex items-center gap-3">
            <User className="h-5 w-5 text-primary" />
            <h2 className="text-lg font-semibold">Profile</h2>
          </div>
          <div className="mt-4 space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Name</label>
              <input
                type="text"
                defaultValue="X-Men Fan"
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Email</label>
              <input
                type="email"
                defaultValue="fan@example.com"
                disabled
                className="w-full rounded-md border border-input bg-muted px-3 py-2 text-sm text-muted-foreground"
              />
            </div>
          </div>
        </section>

        {/* Reading Preferences */}
        <section className="rounded-lg border border-border bg-card p-6">
          <div className="flex items-center gap-3">
            <BookOpen className="h-5 w-5 text-primary" />
            <h2 className="text-lg font-semibold">Reading Preferences</h2>
          </div>
          <div className="mt-4 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Preferred Reading Order</p>
                <p className="text-sm text-muted-foreground">Choose how you want to read comics</p>
              </div>
              <select
                value={readingPreferences.preferredReadingOrder}
                onChange={(e) =>
                  setReadingPreferences({
                    ...readingPreferences,
                    preferredReadingOrder: e.target.value,
                  })
                }
                className="rounded-md border border-input bg-background px-3 py-2 text-sm"
              >
                <option value="publication">Publication Order</option>
                <option value="chronological">Chronological</option>
                <option value="era">By Era</option>
              </select>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Include Spin-offs</p>
                <p className="text-sm text-muted-foreground">
                  Show spin-off series in recommendations
                </p>
              </div>
              <input
                type="checkbox"
                checked={readingPreferences.includeSpinOffs}
                onChange={(e) =>
                  setReadingPreferences({
                    ...readingPreferences,
                    includeSpinOffs: e.target.checked,
                  })
                }
                className="h-4 w-4"
              />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Show Spoilers</p>
                <p className="text-sm text-muted-foreground">
                  Reveal spoilers in descriptions
                </p>
              </div>
              <input
                type="checkbox"
                checked={readingPreferences.showSpoilers}
                onChange={(e) =>
                  setReadingPreferences({
                    ...readingPreferences,
                    showSpoilers: e.target.checked,
                  })
                }
                className="h-4 w-4"
              />
            </div>
          </div>
        </section>

        {/* Theme */}
        <section className="rounded-lg border border-border bg-card p-6">
          <div className="flex items-center gap-3">
            {theme === "dark" ? (
              <Moon className="h-5 w-5 text-primary" />
            ) : (
              <Sun className="h-5 w-5 text-primary" />
            )}
            <h2 className="text-lg font-semibold">Appearance</h2>
          </div>
          <div className="mt-4 flex items-center justify-between">
            <div>
              <p className="font-medium">Theme</p>
              <p className="text-sm text-muted-foreground">
                Current theme: {theme === "dark" ? "Dark" : "Light"}
              </p>
            </div>
            <button
              onClick={toggleTheme}
              className="rounded-md border border-border bg-background px-4 py-2 text-sm font-medium hover:bg-muted"
            >
              Toggle Theme
            </button>
          </div>
        </section>

        {/* Data */}
        <section className="rounded-lg border border-border bg-card p-6">
          <div className="flex items-center gap-3">
            <Download className="h-5 w-5 text-primary" />
            <h2 className="text-lg font-semibold">Data</h2>
          </div>
          <div className="mt-4 flex items-center justify-between">
            <div>
              <p className="font-medium">Export Data</p>
              <p className="text-sm text-muted-foreground">
                Download your reading progress and preferences
              </p>
            </div>
            <button className="rounded-md border border-border bg-background px-4 py-2 text-sm font-medium hover:bg-muted">
              Export
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
