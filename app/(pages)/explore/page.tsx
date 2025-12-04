"use client";

import { useState, useMemo } from "react";
import FadeIn from "@/app/components/(animations)/FadeIn";
import { FaSearch, FaMapMarkerAlt, FaClock, FaTimes } from "react-icons/fa";
import { GeistSans } from "geist/font/sans";
import opportunitiesData from "@/app/(pages)/explore/opportunitiesData.json";
import Link from "next/link";


const officialOpps = await import("@/app/(pages)/explore/opportunitiesData.json");
const userOpps = await import("@/app/(pages)/explore/user-opportunities.json");
const allOpportunities = [
  ...officialOpps.default.opportunities,
  ...userOpps.default
];

// Page config
const PageTitle = "Explore Opportunities";
const PageDescription = "Discover global volunteering and internship opportunities tailored to your skills and passions.";

// Types (kept from your code)
type Opportunity = typeof opportunitiesData.opportunities[0];
type Filters = {
  search: string;
  category: string;
  type: string;
  duration: string;
  difficulty: string;
};

export default function ExplorePage() {
  const [filters, setFilters] = useState<Filters>({
    search: "",
    category: "all",
    type: "all",
    duration: "all",
    difficulty: "all",
  });

  const filteredOpportunities = useMemo(() => {
    return opportunitiesData.opportunities.filter((opportunity) => {
      const matchesSearch =
        opportunity.title.toLowerCase().includes(filters.search.toLowerCase()) ||
        opportunity.description.toLowerCase().includes(filters.search.toLowerCase()) ||
        opportunity.skills.some((skill) =>
          skill.toLowerCase().includes(filters.search.toLowerCase())
        );

      const matchesCategory = filters.category === "all" || opportunity.category === filters.category;
      const matchesType = filters.type === "all" || opportunity.type === filters.type;
      const matchesDuration = filters.duration === "all" || opportunity.duration === filters.duration;
      const matchesDifficulty = filters.difficulty === "all" || opportunity.difficulty === filters.difficulty;

      return matchesSearch && matchesCategory && matchesType && matchesDuration && matchesDifficulty;
    });
  }, [filters]);

  const handleFilterChange = (key: keyof Filters, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const clearFilters = () => {
    setFilters({
      search: "",
      category: "all",
      type: "all",
      duration: "all",
      difficulty: "all",
    });
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "beginner":
        return "bg-emerald-100 text-emerald-800";
      case "intermediate":
        return "bg-amber-100 text-amber-800";
      case "advanced":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getTypeColor = (type: string) => {
    return type === "volunteering"
      ? "bg-teal-100 text-teal-800"
      : "bg-indigo-100 text-indigo-800";
  };

  return (
    <div className={`${GeistSans.className} min-h-screen bg-linear-to-br from-emerald-50 via-teal-50 to-cyan-50 py-16 px-4`}>
      <div className="container-default max-w-7xl mx-auto">
        {/* Header */}
        <FadeIn>
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-extrabold bg-linear-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent mb-6">
              {PageTitle}
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 max-w-4xl mx-auto leading-relaxed">
              {PageDescription}
            </p>
          </div>
        </FadeIn>

        {/* Filters Section */}
        <FadeIn delay={0.2}>
          <div className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-xl p-8 mb-12 border border-white/20">
            {/* Search */}
            <div className="relative max-w-3xl mx-auto mb-8">
              <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500" />
              <input
                type="text"
                placeholder="Search by title, description, skills, or keywords..."
                className="w-full pl-12 pr-12 py-4 border border-gray-300 rounded-2xl focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100 transition-all outline-none text-gray-900 placeholder:text-gray-500"
                value={filters.search}
                onChange={(e) => handleFilterChange("search", e.target.value)}
                aria-label="Search opportunities"
              />
              {filters.search && (
                <button
                  onClick={() => handleFilterChange("search", "")}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                  aria-label="Clear search"
                >
                  <FaTimes className="h-5 w-5" />
                </button>
              )}
            </div>

            {/* Filter Dropdowns */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <select
                className="px-6 py-4 border border-gray-300 rounded-2xl focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100 transition-all outline-none text-gray-900"
                value={filters.category}
                onChange={(e) => handleFilterChange("category", e.target.value)}
                aria-label="Filter by category"
              >
                <option value="all">All Categories</option>
                {opportunitiesData.filters.categories.slice(1).map((cat) => (
                  <option key={cat} value={cat}>
                    {cat.charAt(0).toUpperCase() + cat.slice(1)}
                  </option>
                ))}
              </select>

              <select
                className="px-6 py-4 border border-gray-300 rounded-2xl focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100 transition-all outline-none text-gray-900"
                value={filters.type}
                onChange={(e) => handleFilterChange("type", e.target.value)}
                aria-label="Filter by type"
              >
                <option value="all">All Types</option>
                {opportunitiesData.filters.types.slice(1).map((type) => (
                  <option key={type} value={type}>
                    {type.charAt(0).toUpperCase() + type.slice(1)}
                  </option>
                ))}
              </select>

              <select
                className="px-6 py-4 border border-gray-300 rounded-2xl focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100 transition-all outline-none text-gray-900"
                value={filters.duration}
                onChange={(e) => handleFilterChange("duration", e.target.value)}
                aria-label="Filter by duration"
              >
                <option value="all">All Durations</option>
                {opportunitiesData.filters.durations.slice(1).map((dur) => (
                  <option key={dur} value={dur}>
                    {dur}
                  </option>
                ))}
              </select>

              <select
                className="px-6 py-4 border border-gray-300 rounded-2xl focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100 transition-all outline-none text-gray-900"
                value={filters.difficulty}
                onChange={(e) => handleFilterChange("difficulty", e.target.value)}
                aria-label="Filter by difficulty"
              >
                <option value="all">All Difficulties</option>
                {opportunitiesData.filters.difficulties.slice(1).map((diff) => (
                  <option key={diff} value={diff}>
                    {diff.charAt(0).toUpperCase() + diff.slice(1)}
                  </option>
                ))}
              </select>
            </div>

            <div className="text-center mt-6">
              <button
                onClick={clearFilters}
                className="px-8 py-3 bg-linear-to-r from-emerald-500 to-teal-600 text-white font-bold rounded-2xl hover:from-emerald-600 hover:to-teal-700 transition-all shadow-lg"
              >
                Clear All Filters
              </button>
            </div>
          </div>
        </FadeIn>

        {/* Opportunities Grid */}
        <FadeIn delay={0.4}>
          {filteredOpportunities.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredOpportunities.map((opportunity) => (
                <div
                  key={opportunity.id}
                  className="group bg-white/80 backdrop-blur-lg rounded-3xl shadow-xl border border-white/30 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 overflow-hidden"
                >
                  <div className="p-8">
                    {/* Emoji + Type */}
                    <div className="flex items-center justify-between mb-6">
                      <div className="text-5xl">{opportunity.image}</div>
                      <span className={`px-4 py-2 rounded-full text-sm font-medium ${getTypeColor(opportunity.type)}`}>
                        {opportunity.type.charAt(0).toUpperCase() + opportunity.type.slice(1)}
                      </span>
                    </div>

                    {/* Title + Desc */}
                    <h3 className="text-2xl font-bold text-gray-800 mb-4 group-hover:text-emerald-600 transition-colors">
                      {opportunity.title}
                    </h3>
                    <p className="text-gray-600 mb-6 line-clamp-3 leading-relaxed">
                      {opportunity.description}
                    </p>

                    {/* Location + Duration */}
                    <div className="flex items-center gap-6 text-gray-600 mb-6 text-sm">
                      <span className="flex items-center gap-2">
                        <FaMapMarkerAlt className="h-4 w-4" />
                        {opportunity.location}
                      </span>
                      <span className="flex items-center gap-2">
                        <FaClock className="h-4 w-4" />
                        {opportunity.duration}
                      </span>
                    </div>

                    {/* Skills */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {opportunity.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium hover:bg-gray-200 transition-colors"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>

                    {/* Difficulty + CTA */}
                    <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                      <span className={`px-4 py-2 rounded-full text-sm font-medium ${getDifficultyColor(opportunity.difficulty)}`}>
                        {opportunity.difficulty.charAt(0).toUpperCase() + opportunity.difficulty.slice(1)}
                      </span>
                      <Link
                        href={`/opportunities/${opportunity.id}`}
                        className="px-6 py-3 bg-linear-to-r from-emerald-500 to-teal-600 text-white font-bold rounded-2xl hover:from-emerald-600 hover:to-teal-700 transition-all shadow-md"
                      >
                        Learn More
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-xl p-16 text-center border border-white/20">
              <div className="text-8xl mb-6 text-gray-400">🔍</div>
              <h3 className="text-3xl font-bold text-gray-800 mb-4">No Opportunities Found</h3>
              <p className="text-gray-600 mb-8 max-w-md mx-auto text-lg leading-relaxed">
                Try adjusting your search or filters to discover more ways to make an impact.
              </p>
              <button
                onClick={clearFilters}
                className="px-8 py-4 bg-linear-to-r from-emerald-500 to-teal-600 text-white font-bold rounded-2xl hover:from-emerald-600 hover:to-teal-700 transition-all shadow-lg"
              >
                Reset Filters
              </button>
            </div>
          )}
        </FadeIn>
      </div>

      {/* Floating Post Button */}
      <Link href="/opportunities/post">
        <button className="fixed bottom-8 right-8 bg-linear-to-r from-emerald-500 to-teal-600 text-white p-5 rounded-full shadow-2xl hover:shadow-emerald-500/50 transition-all flex items-center gap-3">
          <FaSearch className="rotate-90 h-6 w-6" /> {/* Using search icon as plus for fun */}
          Post New Opportunity
        </button>
      </Link>
    </div>
  );
}