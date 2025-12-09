"use client";

import { useState, useMemo } from "react";
import { fakeGames } from "@/data/FakeGames";
import SortIcon from "@/components/icons/SortIcon";

export default function GameList() {
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");
  const [page, setPage] = useState(1);

  const itemsPerPage = 5;

  // Sorting logic
  const sortedGames = useMemo(() => {
    return [...fakeGames].sort((a, b) =>
      sortOrder === "asc" ? a.hours - b.hours : b.hours - a.hours
    );
  }, [sortOrder]);

  // Pagination slice
  const start = (page - 1) * itemsPerPage;
  const paginatedGames = sortedGames.slice(start, start + itemsPerPage);

  const totalPages = Math.ceil(fakeGames.length / itemsPerPage);

  return (
    <div className="p-4 bg-gray-900 rounded-xl border border-gray-700">
      <div className="flex justify-between items-center mb-4">
        <h2 className="font-bold text-lg">Your Games</h2>

        {/* Sort Dropdown */}
        <button
          onClick={() => {
            setSortOrder(sortOrder === "desc" ? "asc" : "desc");
            setPage(1);
          }}
          className="flex items-center gap-2 bg-gray-800 px-3 py-1 rounded-md border border-gray-700 hover:bg-gray-700 transition"
        >
          <SortIcon className={sortOrder === "asc" ? "rotate-180" : ""} />

          <span className="text-sm">
            {sortOrder === "desc" ? "Descending" : "Ascending"}
          </span>
        </button>
      </div>

      {/* Game cards */}
      <div className="space-y-3">
        {paginatedGames.map((g, i) => (
          <div
            key={i}
            className="flex items-center gap-4 bg-gray-800 p-1 rounded-lg border border-gray-700"
          >
            <img
              src={g.pic}
              alt={g.title}
              className="w-48 h-24 object-cover rounded-md"
            />

            <div className="flex flex-col">
              <span className="font-semibold">{g.title}</span>
              <span className="text-gray-400 text-sm">
                {g.hours} hours played
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div className="flex justify-between items-center mt-4">
        <button
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
          className="px-3 py-1 bg-gray-800 border border-gray-700 rounded-md disabled:opacity-50"
        >
          Previous
        </button>

        <span className="text-sm text-gray-400">
          Page {page} / {totalPages}
        </span>

        <button
          disabled={page === totalPages}
          onClick={() => setPage(page + 1)}
          className="px-3 py-1 bg-gray-800 border border-gray-700 rounded-md disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  );
}
