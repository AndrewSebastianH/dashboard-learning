interface TopRecentProps {
  games: {
    title: string;
    pic: string;
    recentHours: number;
    lastOpened: string;
  }[];
}

import { getTopThreeRecentlyPlayed } from "@/lib/helpers";

export default function TopRecentCard({ games }: TopRecentProps) {
  const topThree = getTopThreeRecentlyPlayed(games);

  return (
    <div className="p-6 bg-gray-900 rounded-xl border border-gray-700">
      {/* Heading */}
      <h2 className="font-bold text-lg mb-4">Top Recently Played</h2>

      <div className="flex flex-col gap-4">
        {topThree.map((game, index) => (
          <div key={index} className="flex items-center gap-4">
            {/* Horizontal Image */}
            <img
              src={game.pic}
              alt={game.title}
              className="w-48 h-16 object-cover rounded-md"
            />

            {/* Text */}
            <div className="flex flex-col w-full">
              <span className="font-semibold">{game.title}</span>

              <span className="text-gray-400 text-sm">
                {game.recentHours} hrs played last 2 weeks
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
