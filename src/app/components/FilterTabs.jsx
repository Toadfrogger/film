
"use client";

const tabs = [
  { label: "All movies", value: "all" },
  { label: "Watchlist", value: "watchlist" },
  { label: "Watching", value: "watching" },
  { label: "Watched", value: "watched" },
  { label: "Favourites", value: "favourites" },
];

export default function FilterTabs({
  activeTab,
  setActiveTab,
}) {
  return (
    <div className="flex flex-wrap gap-2">

      {tabs.map(tab => (
        <button
          key={tab.value}
          onClick={() => setActiveTab(tab.value)}
          aria-pressed={activeTab === tab.value}
          className={`rounded-full border px-4 py-2
                      text-sm font-medium
            ${
              activeTab === tab.value
                ? "border-primary bg-primary text-white"
                : "border-outline bg-white text-muted hover:bg-lavender"
            }`}
        >
          {tab.label}
        </button>
      ))}

    </div>
  );
}
