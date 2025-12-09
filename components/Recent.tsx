interface RecentProps {
  game: {
    title: string;
    picVertical: string;
    recentHours: number;
    lastOpened: string;
  };
}
import { formatLastOpened } from "@/lib/helpers";

export default function RecentCard({ game }: RecentProps) {
  return (
    <div className="p-6 bg-gray-900 rounded-xl border border-gray-700">
      {/* Heading */}
      <h2 className="font-bold text-lg mb-4">Recently Played</h2>

      {/* Content: image left, text right */}
      <div className="flex items-center gap-4">
        {/* Game Image */}
        <img
          src={game.picVertical}
          alt={game.title}
          className="w-34 h-48 object-cover rounded-md"
        />

        {/* Text Details */}
        <div className="flex flex-col w-full">
          <div className="flex flex-col items-end">
            <span className="font-bold text-2xl">{game.title}</span>

            <span className="text-gray-400 text-sm mt-4">
              {game.recentHours} hrs played last 2 weeks
            </span>

            <span className="text-gray-400 text-sm">
              last played on {formatLastOpened(game.lastOpened)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
