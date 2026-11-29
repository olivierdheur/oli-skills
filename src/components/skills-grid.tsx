"use client";

import { useState, useMemo, useCallback, useEffect, useRef } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AddToTrayButton, useSkillTray } from "@/components/skill-tray";

interface Skill {
  slug: string;
  name: string;
  description: string;
  source: string;
  category: string;
}

interface SourceFilterProps {
  sources: { key: string; label: string; count: number }[];
  sourceFilter: string | null;
  onSourceChange: (source: string | null) => void;
  totalSkills: number;
}

function SourceFilter({ sources, sourceFilter, onSourceChange, totalSkills }: SourceFilterProps) {
  const [showAll, setShowAll] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const VISIBLE_COUNT = 10;

  const filteredSources = useMemo(() => {
    if (!searchQuery) return sources;
    const q = searchQuery.toLowerCase();
    return sources.filter(
      (s) => s.label.toLowerCase().includes(q) || s.key.toLowerCase().includes(q)
    );
  }, [sources, searchQuery]);

  const visibleSources = showAll ? filteredSources : filteredSources.slice(0, VISIBLE_COUNT);
  const hiddenCount = filteredSources.length - VISIBLE_COUNT;

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
          Source
        </span>
        <span className="text-xs text-zinc-400">({sources.length})</span>
        <div className="flex-1 h-px bg-gradient-to-r from-zinc-200 dark:from-zinc-800 to-transparent" />
        {sources.length > VISIBLE_COUNT && (
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter sources..."
            className="px-2 py-1 text-xs rounded-md border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 w-32 focus:outline-none focus:ring-1 focus:ring-zinc-900 dark:focus:ring-zinc-100"
          />
        )}
      </div>
      <div className="flex items-center gap-2 flex-wrap">
        <button
          onClick={() => onSourceChange(null)}
          className={`filter-pill px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
            !sourceFilter
              ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 shadow-lg"
              : "text-zinc-600 dark:text-zinc-400 bg-zinc-100/80 dark:bg-zinc-800/80 hover:bg-zinc-200 dark:hover:bg-zinc-700"
          }`}
        >
          All
          <span className="ml-1.5 text-xs opacity-70">{totalSkills}</span>
        </button>
        {visibleSources.map(({ key, label, count }) => {
          const isActive = sourceFilter === key;
          return (
            <button
              key={key}
              onClick={() => onSourceChange(isActive ? null : key)}
              className={`filter-pill px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                isActive
                  ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
                  : "text-zinc-600 dark:text-zinc-400 bg-zinc-100/80 dark:bg-zinc-800/80 hover:bg-zinc-200 dark:hover:bg-zinc-700"
              }`}
            >
              {label}
              <span className="ml-1 text-xs opacity-70">{count}</span>
            </button>
          );
        })}
        {!showAll && hiddenCount > 0 && !searchQuery && (
          <button
            onClick={() => setShowAll(true)}
            className="filter-pill px-3 py-1.5 rounded-lg text-sm font-medium text-zinc-900 dark:text-zinc-100 bg-white dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-600 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-all"
          >
            +{hiddenCount} more
          </button>
        )}
        {showAll && sources.length > VISIBLE_COUNT && !searchQuery && (
          <button
            onClick={() => setShowAll(false)}
            className="filter-pill px-3 py-1.5 rounded-lg text-sm font-medium text-zinc-500 dark:text-zinc-400 bg-zinc-100/80 dark:bg-zinc-800/80 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-all"
          >
            Show less
          </button>
        )}
      </div>
    </div>
  );
}

const sourceLabels: Record<string, string> = {
  cursor: "ECC",
  agents: "Emil",
  superpowers: "Superpowers",
  marketing: "Marketing",
  vercel: "Vercel",
  seo: "Claude SEO",
  agency: "Agency",
  mattpocock: "Matt Pocock",
  jmanico: "Jim Manico",
  heygen: "HeyGen",
  "21st": "21st.dev",
  bradautomates: "Brad Automates",
  apify: "Apify",
  langchain: "LangChain",
  aws: "AWS",
  owasp: "OWASP",
  phaedra: "Phaedra",
  productside: "Productside",
  consulting: "Consulting",
  strategy: "Strategy",
  deallens: "DealLens",
  gtm: "GTM",
  finance: "Finance",
  analytics: "Analytics",
  "claude-legal": "Claude Legal",
  "lq-skills": "Legal Quants",
  kevin: "Kevin AI",
  "uk-legal": "UK Legal",
  "ukummar-legal": "Legal AI Skills",
  "social-media": "Social Media",
  "aaron-marketing": "Aaron Marketing",
  "business-skills": "Business Skills",
  pawbytes: "Pawbytes",
  affitor: "Affitor",
  "content-creation": "Content Creation",
  copywriting: "Copywriting",
  fyp: "FYP Skills",
  "gen-media": "Gen Media",
  pexo: "Pexo AI",
  comfiest: "Comfiest",
  "media-skills": "Media Skills",
  "comfyui-dev": "ComfyUI Dev",
  "amazon-sp": "Amazon SP",
  "vibe-seller": "Vibe Seller",
  hasdata: "HasData",
  "growth-marketing": "Growth Marketing",
  fivetran: "Fivetran",
};

const categoryIcons: Record<string, string> = {
  // Parent categories
  "Development": "💻",
  "Media": "🎬",
  "Product": "🗺️",
  "E-commerce": "🛒",
  "Security": "🔒",
  "AI": "🤖",
  "Design": "🎨",
  "Frontend": "🖥️",
  "Backend": "⚙️",
  "Languages": "📝",
  "Architecture": "🏗️",
  "DevOps": "🚀",
  "Testing": "🧪",
  "Marketing": "📈",
  "Writing": "✍️",
  "Workflow": "⚡",
  "Data": "📊",
  "Roles": "🎭",
  "Other": "📦",
  // Subcategories
  "Threat Modeling": "🎯",
  "Logging & Audit": "📋",
  "Dependencies": "📦",
  "Auth": "🔐",
  "General": "📌",
  "Agents": "🤖",
  "LLM Patterns": "💬",
  "Coding Dictionary": "📖",
  "Tools": "🔧",
  "Animation": "🎬",
  "Components": "🧩",
  "UI Patterns": "🎨",
  "Prototyping": "✏️",
  "React": "⚛️",
  "Vue": "💚",
  "Other Frameworks": "🔷",
  "API": "🔌",
  "Database": "🗄️",
  "Frameworks": "📚",
  "TypeScript": "🔷",
  "Python": "🐍",
  "Rust": "🦀",
  "Swift": "🍎",
  "Go": "🐹",
  "Patterns": "🧬",
  "Codebase": "📂",
  "CI/CD": "🔄",
  "Containers": "🐳",
  "Infrastructure": "☁️",
  "Git": "🌿",
  "Unit": "🔬",
  "E2E": "🎭",
  "SEO": "🔍",
  "Ads & PPC": "💰",
  "Email": "📧",
  "Social": "💬",
  "Conversion": "📈",
  "Content": "📝",
  "Analytics": "📊",
  "Technical": "📄",
  "Business": "💼",
  "Planning": "📋",
  "Execution": "⚡",
  "Review": "🔎",
  "Analysis": "📈",
  "ML": "🧠",
  "Engineering": "👨‍💻",
  "Market Intelligence": "🔍",
  "Strategy": "🎯",
  "Finance": "💵",
  "Consulting": "💼",
  "Sales": "🤝",
  "Operations": "⚙️",
  "Video": "🎬",
  "Research": "🔬",
  "Legal": "⚖️",
  "Contracts": "📄",
  "Compliance": "✅",
  "Due Diligence": "🔍",
  "Corporate": "🏢",
  "IP": "💡",
  "Employment": "👔",
  "Social Media": "📱",
  "Affiliate": "🔗",
  "Ads": "📢",
  "Copywriting": "✍️",
  "Influencer": "⭐",
  "Video Generation": "🎬",
  "Image Generation": "🖼️",
  "3D & Spatial": "🎮",
  "Audio Generation": "🎵",
  "Creative Direction": "🎨",
  "Amazon": "📦",
  "Shopify": "🛍️",
  "Marketplace": "🏪",
  "Inventory": "📋",
  "Payments": "💳",
  "Specialist": "🎯",
  "Debugging": "🪲",
  "Code review": "👀",
  "Upgrades & migrations": "⬆️",
  "API design": "🔌",
  "Databases": "🗄️",
  "Accessibility": "♿",
  "Motion": "🎞️",
  "Frontend UI": "🖥️",
  "Backend services": "⚙️",
  "Auth & identity": "🔐",
  "Git & pull requests": "🌿",
  "CI & deployment": "🚀",
  "Performance": "⚡",
  "Observability": "📡",
  "Cloud infrastructure": "☁️",
  "AI agents": "🤖",
  "AI applications": "💬",
  "Security engineering": "🔒",
  "Scraping & extraction": "🕸️",
  "Language craft": "📝",
  "Documentation": "📄",
  "Error handling": "🚧",
  "Audio": "🎵",
  "3D & scenes": "🎮",
  "Social content": "💬",
  "Landing pages & CRO": "📈",
  "Copy": "✍️",
  "Audience research": "🔬",
  "Launch & pricing": "🏷️",
  "Influencer & PR": "⭐",
  "Brand": "🎯",
  "Amazon listings": "📦",
  "Amazon operations": "📦",
  "Marketplaces": "🏪",
  "Store analytics": "📊",
  "Contract review": "📄",
  "Privacy": "🔏",
  "Corporate governance": "🏢",
  "Disputes": "⚖️",
  "Intellectual property": "💡",
  "Regulatory compliance": "✅",
  "Practice support": "📌",
  "Drafting": "✒️",
  "People": "👥",
  "Market intelligence": "🔍",
  "Consulting method": "💼",
  "Dashboards & metrics": "📊",
  "Data quality": "🧹",
  "Pipelines": "🔀",
  "Specs & planning": "📋",
  "Discovery": "🔬",
  "Articles": "📰",
  "Developer tooling": "🔧",
  "Interface craft": "🖌️",
  "Agent workflow": "🧭",
  "Skill authoring": "🧩",
  "Posts & scripts": "🧵",
  "Offers & funnels": "🧲",
  "Customer success": "🎧",
  "Client delivery": "📬",
  "Web lookup": "🌐",
  "Geospatial": "🌍",
};

const suggestedSearches = [
  { label: "Animation", query: "animation" },
  { label: "React", query: "react" },
  { label: "SEO", query: "seo" },
  { label: "Marketing", query: "marketing" },
  { label: "Testing", query: "test" },
  { label: "Security", query: "security" },
];

interface SkillsGridProps {
  skills: Skill[];
  onFilteredCountChange?: (count: number) => void;
}

export function SkillsGrid({ skills, onFilteredCountChange }: SkillsGridProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const searchInputRef = useRef<HTMLInputElement>(null);
  const { has: skillInTray } = useSkillTray();
  
  const [search, setSearch] = useState(searchParams.get("q") || "");
  const [sourceFilter, setSourceFilter] = useState<string | null>(searchParams.get("source"));
  const [categoryFilter, setCategoryFilter] = useState<string | null>(searchParams.get("category"));

  const updateURL = useCallback((newSearch: string, newSource: string | null, newCategory: string | null) => {
    const params = new URLSearchParams();
    if (newSearch) params.set("q", newSearch);
    if (newSource) params.set("source", newSource);
    if (newCategory) params.set("category", newCategory);
    const queryString = params.toString();
    router.push(queryString ? `?${queryString}` : "/", { scroll: false });
  }, [router]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
      if (e.key === "Escape") {
        if (document.activeElement === searchInputRef.current) {
          if (search) {
            setSearch("");
            updateURL("", sourceFilter, categoryFilter);
          } else {
            searchInputRef.current?.blur();
          }
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [search, sourceFilter, categoryFilter, updateURL]);

  const [expandedParents, setExpandedParents] = useState<Set<string>>(new Set());

  // Parse hierarchical categories
  const { parentCategories, categoryTree } = useMemo(() => {
    const tree = new Map<string, { count: number; subcategories: Map<string, number> }>();
    
    for (const skill of skills) {
      const parts = skill.category.split(" > ");
      const parent = parts[0];
      const sub = parts[1] || "General";
      
      if (!tree.has(parent)) {
        tree.set(parent, { count: 0, subcategories: new Map() });
      }
      const node = tree.get(parent)!;
      node.count++;
      node.subcategories.set(sub, (node.subcategories.get(sub) || 0) + 1);
    }
    
    const parents = Array.from(tree.entries())
      .map(([name, data]) => ({
        name,
        count: data.count,
        subcategories: Array.from(data.subcategories.entries())
          .map(([subName, subCount]) => ({ name: subName, fullName: `${name} > ${subName}`, count: subCount }))
          .sort((a, b) => b.count - a.count)
      }))
      .sort((a, b) => b.count - a.count);
    
    return { parentCategories: parents, categoryTree: tree };
  }, [skills]);

  const toggleParentExpand = (parent: string) => {
    setExpandedParents(prev => {
      const next = new Set(prev);
      if (next.has(parent)) {
        next.delete(parent);
      } else {
        next.add(parent);
      }
      return next;
    });
  };

  const filteredSkills = useMemo(() => {
    const results = skills.filter((skill) => {
      const matchesSearch =
        search === "" ||
        skill.name.toLowerCase().includes(search.toLowerCase()) ||
        skill.description.toLowerCase().includes(search.toLowerCase());
      const matchesSource = !sourceFilter || skill.source === sourceFilter;
      
      // Category filter: match exact category OR parent category
      let matchesCategory = !categoryFilter;
      if (categoryFilter) {
        if (categoryFilter.includes(" > ")) {
          // Exact subcategory match
          matchesCategory = skill.category === categoryFilter;
        } else {
          // Parent category match
          matchesCategory = skill.category.startsWith(categoryFilter + " > ") || skill.category === categoryFilter;
        }
      }
      
      return matchesSearch && matchesSource && matchesCategory;
    });
    return results;
  }, [skills, search, sourceFilter, categoryFilter]);

  useEffect(() => {
    onFilteredCountChange?.(filteredSkills.length);
  }, [filteredSkills.length, onFilteredCountChange]);

  const sourceCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const skill of skills) {
      counts[skill.source] = (counts[skill.source] || 0) + 1;
    }
    return counts;
  }, [skills]);

  const sources = useMemo(() => {
    return Object.entries(sourceCounts)
      .map(([key, count]) => ({
        key,
        label: sourceLabels[key] || key,
        count,
      }))
      .sort((a, b) => b.count - a.count);
  }, [sourceCounts]);

  const handleSearchChange = (value: string) => {
    setSearch(value);
    updateURL(value, sourceFilter, categoryFilter);
  };

  const handleSourceChange = (source: string | null) => {
    setSourceFilter(source);
    updateURL(search, source, categoryFilter);
  };

  const handleCategoryChange = (category: string | null) => {
    setCategoryFilter(category);
    updateURL(search, sourceFilter, category);
  };

  const clearAllFilters = () => {
    setSearch("");
    setSourceFilter(null);
    setCategoryFilter(null);
    updateURL("", null, null);
  };

  const hasFilters = search || sourceFilter || categoryFilter;

  return (
    <>
      <div className="mb-8 space-y-5">
        <div className="relative group">
          <div className="relative">
            <svg
              className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-400 transition-colors group-focus-within:text-zinc-900 dark:group-focus-within:text-zinc-100"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            <input
              ref={searchInputRef}
              type="text"
              placeholder="Search skills..."
              value={search}
              onChange={(e) => handleSearchChange(e.target.value)}
              className="search-input w-full pl-12 pr-24 py-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none text-base"
            />
            <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-2">
              {search && (
                <button
                  onClick={() => handleSearchChange("")}
                  className="p-1 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                >
                  <svg className="w-4 h-4 text-zinc-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              )}
              <kbd className="hidden sm:inline-flex items-center gap-1 px-2 py-1 rounded-md bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400 text-xs font-mono border border-zinc-200 dark:border-zinc-700">
                <span className="text-[10px]">⌘</span>K
              </kbd>
            </div>
          </div>
        </div>

        <SourceFilter
          sources={sources}
          sourceFilter={sourceFilter}
          onSourceChange={handleSourceChange}
          totalSkills={skills.length}
        />

        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">Category</span>
            <div className="flex-1 h-px bg-gradient-to-r from-zinc-200 dark:from-zinc-800 to-transparent" />
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={() => handleCategoryChange(null)}
              className={`filter-pill px-3 py-1.5 rounded-lg text-xs font-medium ${
                !categoryFilter
                  ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 shadow-md"
                  : "text-zinc-600 dark:text-zinc-400 bg-zinc-100/80 dark:bg-zinc-800/80"
              }`}
            >
              All
            </button>
            {parentCategories.map(({ name: parentName, count, subcategories }) => {
              const isParentActive = categoryFilter === parentName;
              const isSubActive = categoryFilter?.startsWith(parentName + " > ");
              const isExpanded = expandedParents.has(parentName);
              const hasMultipleSubs = subcategories.length > 1;
              
              return (
                <div key={parentName} className="relative">
                  <div className="flex items-center">
                    <button
                      onClick={() => handleCategoryChange(isParentActive ? null : parentName)}
                      className={`filter-pill px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 ${
                        isParentActive || isSubActive
                          ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 shadow-md"
                          : "text-zinc-600 dark:text-zinc-400 bg-zinc-100/80 dark:bg-zinc-800/80"
                      } ${hasMultipleSubs ? "rounded-r-none pr-2" : ""}`}
                    >
                      <span>{categoryIcons[parentName] || "📦"}</span>
                      <span>{parentName}</span>
                      <span className="opacity-60">{count}</span>
                    </button>
                    {hasMultipleSubs && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleParentExpand(parentName);
                        }}
                        className={`filter-pill px-2 py-1.5 rounded-lg rounded-l-none text-xs font-medium border-l border-zinc-300/50 dark:border-zinc-600/50 hover:bg-zinc-200 dark:hover:bg-zinc-700 ${
                          isParentActive || isSubActive
                            ? "bg-zinc-800 text-white dark:bg-zinc-200 dark:text-zinc-900 shadow-md"
                            : "text-zinc-500 dark:text-zinc-400 bg-zinc-100/80 dark:bg-zinc-800/80"
                        }`}
                        title="Show subcategories"
                      >
                        <svg
                          className={`w-4 h-4 transition-transform duration-200 ${isExpanded ? "rotate-180" : ""}`}
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2.5}
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                        </svg>
                      </button>
                    )}
                  </div>
                  
                  {isExpanded && hasMultipleSubs && (
                    <div className="absolute top-full left-0 mt-1 z-20 bg-white dark:bg-zinc-900 rounded-lg shadow-lg border border-zinc-200 dark:border-zinc-700 p-1.5 min-w-[160px]">
                      {subcategories.map(({ name: subName, fullName, count: subCount }) => (
                        <button
                          key={fullName}
                          onClick={() => {
                            handleCategoryChange(categoryFilter === fullName ? null : fullName);
                            setExpandedParents(new Set());
                          }}
                          className={`w-full text-left px-2.5 py-1.5 rounded-md text-xs font-medium flex items-center gap-1.5 ${
                            categoryFilter === fullName
                              ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
                              : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                          }`}
                        >
                          <span>{categoryIcons[subName] || "📌"}</span>
                          <span className="flex-1">{subName}</span>
                          <span className="opacity-60">{subCount}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {hasFilters && (
          <div className="flex items-center justify-between pt-2">
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              Showing <span className="font-semibold text-zinc-900 dark:text-zinc-100">{filteredSkills.length}</span> of {skills.length} skills
            </p>
            <button
              onClick={clearAllFilters}
              className="text-sm text-zinc-900 dark:text-zinc-100 font-medium underline underline-offset-2"
            >
              Clear all filters
            </button>
          </div>
        )}
      </div>

      {filteredSkills.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredSkills.map((skill, index) => {
            const sourceLabel = sourceLabels[skill.source] || skill.source;
            const staggerDelay = Math.min(index * 30, 300);
            
            return (
              <Link 
                key={skill.slug} 
                href={`/skill/${skill.slug}`}
                className="skill-card-enter"
                style={{ animationDelay: `${staggerDelay}ms` }}
              >
                <Card className={`skill-card relative h-full cursor-pointer border-zinc-200/80 dark:border-zinc-800/80 bg-white/90 dark:bg-zinc-900/70 backdrop-blur-sm overflow-hidden group ${
                  skillInTray(skill.slug) ? "ring-2 ring-zinc-900 dark:ring-zinc-100" : ""
                }`}>
                  <CardHeader className="space-y-3 pb-4">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-lg bg-zinc-900 dark:bg-zinc-100 flex items-center justify-center">
                          <svg
                            className="w-4 h-4 text-white dark:text-zinc-900"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2}
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M13 10V3L4 14h7v7l9-11h-7z"
                            />
                          </svg>
                        </div>
                        <CardTitle className="text-base font-semibold text-zinc-900 dark:text-zinc-50 tracking-tight">
                          {skill.name}
                        </CardTitle>
                      </div>
                    </div>
                    <div className="flex gap-1.5 flex-wrap">
                      <Badge variant="outline" className="text-[10px] font-medium bg-zinc-50/80 dark:bg-zinc-800/50 text-zinc-600 dark:text-zinc-400 border-zinc-200/80 dark:border-zinc-700/50">
                        {categoryIcons[skill.category]} {skill.category}
                      </Badge>
                      <Badge variant="outline" className="text-[10px] font-medium bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border-zinc-300 dark:border-zinc-600">
                        {sourceLabel}
                      </Badge>
                    </div>
                    <CardDescription className="text-sm leading-relaxed line-clamp-2 text-zinc-600 dark:text-zinc-400">
                      {skill.description}
                    </CardDescription>
                    <div className="pt-1 flex items-center justify-between gap-2">
                      <code className="text-xs text-zinc-400 dark:text-zinc-500 font-mono bg-zinc-100/80 dark:bg-zinc-800/50 px-2 py-0.5 rounded truncate">
                        /{skill.name}
                      </code>
                      <AddToTrayButton skill={skill} />
                    </div>
                  </CardHeader>
                </Card>
              </Link>
            );
          })}
        </div>
      ) : (
        <div className="empty-state text-center py-20">
          <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-zinc-100 to-zinc-200 dark:from-zinc-800 dark:to-zinc-900 flex items-center justify-center mx-auto mb-6 shadow-inner">
            <svg
              className="w-10 h-10 text-zinc-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>
          <p className="text-xl font-semibold text-zinc-900 dark:text-zinc-100 mb-2 tracking-tight">
            No skills found
          </p>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-6">
            {search 
              ? `No results for "${search}"${sourceFilter ? ` in ${sourceLabels[sourceFilter] || sourceFilter}` : ''}` 
              : "Try a different filter combination"
            }
          </p>
          
          <div className="mb-6">
            <p className="text-xs font-medium text-zinc-400 dark:text-zinc-500 mb-3 uppercase tracking-wider">Try searching for</p>
            <div className="flex flex-wrap justify-center gap-2">
              {suggestedSearches.map(({ label, query }) => (
                <button
                  key={query}
                  onClick={() => {
                    handleSearchChange(query);
                    handleSourceChange(null);
                    handleCategoryChange(null);
                  }}
                  className="filter-pill px-3 py-1.5 rounded-lg text-xs font-medium text-zinc-600 dark:text-zinc-400 bg-zinc-100/80 dark:bg-zinc-800/80 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors"
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={clearAllFilters}
            className="filter-pill px-5 py-2.5 rounded-lg text-sm font-medium bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white transition-colors"
          >
            Clear all filters
          </button>
        </div>
      )}
    </>
  );
}
