'use client';

import { FiSearch, FiX } from 'react-icons/fi';
import { useState } from 'react';

interface FilterChip {
  id: string;
  label: string;
  selected: boolean;
}

interface ReelSearchProps {
  onSearch?: (query: string, filters: Record<string, string[]>) => void;
}

export default function ReelSearch({ onSearch }: ReelSearchProps) {
  const [query, setQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  const [topicFilters, setTopicFilters] = useState<FilterChip[]>([
    { id: 'coding', label: 'Coding', selected: false },
    { id: 'fitness', label: 'Fitness', selected: false },
    { id: 'books', label: 'Books', selected: false },
    { id: 'travel', label: 'Travel', selected: false },
    { id: 'cooking', label: 'Cooking', selected: false },
  ]);

  const [moodFilters, setMoodFilters] = useState<FilterChip[]>([
    { id: 'learn', label: 'Learn', selected: false },
    { id: 'relax', label: 'Relax', selected: false },
    { id: 'inspire', label: 'Inspire', selected: false },
    { id: 'connect', label: 'Connect', selected: false },
  ]);

  const [durationFilter, setDurationFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('newest');

  const toggleFilter = (
    filters: FilterChip[],
    setFilters: (f: FilterChip[]) => void,
    id: string
  ) => {
    setFilters(filters.map((f) => (f.id === id ? { ...f, selected: !f.selected } : f)));
  };

  const selectedTopics = topicFilters.filter((f) => f.selected).map((f) => f.id);
  const selectedMoods = moodFilters.filter((f) => f.selected).map((f) => f.id);

  return (
    <div className="sticky top-12 bg-white z-20 border-b border-gray-200">
      <div className="max-w-2xl mx-auto px-4 py-3">
        {/* Search Bar */}
        <div className="relative mb-3">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search reels by topic, hashtag, audio, or keywords..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-gray-100 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Quick Filters */}
        <div className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4">
          {moodFilters.map((mood) => (
            <button
              key={mood.id}
              onClick={() => toggleFilter(moodFilters, setMoodFilters, mood.id)}
              className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap transition ${
                mood.selected
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {mood.label}
            </button>
          ))}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap bg-gray-100 text-gray-700 hover:bg-gray-200 transition"
          >
            ⚙️ More filters
          </button>
        </div>

        {/* Advanced Filters Panel */}
        {showFilters && (
          <div className="mt-3 p-3 bg-gray-50 rounded-lg border border-gray-200 space-y-3">
            {/* Topics */}
            <div>
              <h4 className="text-xs font-semibold text-gray-700 mb-2">Topics</h4>
              <div className="flex flex-wrap gap-2">
                {topicFilters.map((topic) => (
                  <button
                    key={topic.id}
                    onClick={() => toggleFilter(topicFilters, setTopicFilters, topic.id)}
                    className={`px-3 py-1 rounded-full text-xs font-medium transition ${
                      topic.selected
                        ? 'bg-blue-600 text-white'
                        : 'bg-white border border-gray-300 text-gray-700 hover:border-gray-400'
                    }`}
                  >
                    {topic.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Duration */}
            <div>
              <h4 className="text-xs font-semibold text-gray-700 mb-2">Duration</h4>
              <select
                value={durationFilter}
                onChange={(e) => setDurationFilter(e.target.value)}
                className="w-full px-2 py-1 text-xs border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">All lengths</option>
                <option value="short">Short (&lt;1 min)</option>
                <option value="medium">Medium (1-5 min)</option>
                <option value="long">Long (&gt;5 min)</option>
              </select>
            </div>

            {/* Sort */}
            <div>
              <h4 className="text-xs font-semibold text-gray-700 mb-2">Sort by</h4>
              <div className="flex gap-2">
                {[
                  { id: 'newest', label: 'Newest' },
                  { id: 'trending', label: '🔥 Trending' },
                  { id: 'popular', label: 'Most Popular' },
                  { id: 'educational', label: '📚 Educational' },
                ].map((sort) => (
                  <button
                    key={sort.id}
                    onClick={() => setSortBy(sort.id)}
                    className={`px-2 py-1 rounded text-xs font-medium transition ${
                      sortBy === sort.id
                        ? 'bg-blue-600 text-white'
                        : 'bg-white border border-gray-300 text-gray-700 hover:border-gray-400'
                    }`}
                  >
                    {sort.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Active Filters Display */}
        {(selectedTopics.length > 0 || selectedMoods.length > 0) && (
          <div className="mt-3 flex flex-wrap gap-2">
            {selectedTopics.map((topic) => (
              <div
                key={topic}
                className="flex items-center gap-2 bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs"
              >
                <span>#{topic}</span>
                <button
                  onClick={() =>
                    setTopicFilters(topicFilters.map((f) => (f.id === topic ? { ...f, selected: false } : f)))
                  }
                >
                  <FiX size={12} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
