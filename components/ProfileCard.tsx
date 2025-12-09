import Image from "next/image";

interface ProfileProps {
  user: {
    name: string;
    level: number;
    memberSince: string;
    avatar: string;
  };
}

export default function ProfileCard({ user }: ProfileProps) {
  return (
    <div className="w-full bg-gradient-to-r from-slate-800 to-slate-900 p-6 rounded-xl shadow-lg flex gap-6 items-center text-white">
      {/* Avatar */}
      <div className="flex-shrink-0">
        <Image
          src={user.avatar}
          alt="Profile Picture"
          width={80}
          height={80}
          className="rounded-lg border border-slate-700"
        />
      </div>

      {/* Info */}
      <div className="flex flex-col">
        <h2 className="text-2xl font-bold">{user.name}</h2>
        <p className="text-sm text-slate-400">
          Member since {user.memberSince}
        </p>

        <div className="mt-3 flex gap-4 text-sm">
          <span className="px-3 py-1 bg-slate-700/50 rounded-md">
            Level {user.level}
          </span>
        </div>
      </div>
    </div>
  );
}
