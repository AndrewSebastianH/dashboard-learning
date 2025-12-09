import TimelineCard from "@/components/Timeline";
import GameList from "@/components/GameList";
import RecentCard from "@/components/Recent";
import TopRecentCard from "@/components/TopRecents";
import PlaytimePieChart from "@/components/PieStat";
import ProfileCard from "@/components/ProfileCard";
import { getMostRecentlyOpened } from "@/lib/helpers";

import { fakeGames } from "@/data/FakeGames";
import { fakeUser } from "@/data/FakeUser";

export default function DashboardPage() {
  const recentlyOpenedGame = getMostRecentlyOpened(fakeGames);

  return (
    <main className="p-8 space-y-8">
      <h1 className="text-3xl font-bold">Game Dashboard</h1>
      <ProfileCard user={fakeUser} />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <PlaytimePieChart games={fakeGames} />
        <RecentCard game={recentlyOpenedGame} />
        <TopRecentCard games={fakeGames} />
      </div>
      <GameList />
      <TimelineCard games={fakeGames} />
    </main>
  );
}
