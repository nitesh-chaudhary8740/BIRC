import { useState } from "react";
import { CalendarDays, Newspaper } from "lucide-react";
import TabShell from "./TabShell";
import EventsTab from "./EventsTab";
import NewsTab from "./NewsTab";

const HomeTabsSection = () => {
  const [activeTab, setActiveTab] = useState("events");

  return (
    <section className="bg-gray-100 py-10">
  <div className="container max-w-6xl">

        {/* Tabs Header */}
        <div className="flex gap-10 border-b border-gray-300 mb-6">

          <button
            onClick={() => setActiveTab("events")}
            className={`flex items-center gap-2 pb-3 text-sm font-semibold uppercase tracking-wide transition hover:cursor-pointer ${
              activeTab === "events"
                ? "text-accent-brand border-b-2 border-accent-brand"
                : "text-gray-600 hover:text-primary-brand"
            }`}
          >
            <CalendarDays size={16} />
            Events
          </button>

          <button
            onClick={() => setActiveTab("news")}
            className={`flex items-center gap-2 pb-3 text-sm font-semibold uppercase tracking-wide transition hover:cursor-pointer ${
              activeTab === "news"
                ? "text-accent-brand border-b-2 border-accent-brand"
                : "text-gray-600 hover:text-primary-brand"
            }`}
          >
            <Newspaper size={16} />
            Latest News
          </button>

        </div>

        {/* Tab Content */}
        <TabShell>
          {activeTab === "events" ? <EventsTab /> : <NewsTab />}
        </TabShell>

      </div>
    </section>
  );
};

export default HomeTabsSection;