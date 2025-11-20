import { Heart, Play, Clock } from "lucide-react";

const LikedSongs = () => {
  const likedSongs = [
    { id: 1, title: "Midnight Dreams", artist: "Luna Wave", album: "Nocturnal", duration: "3:45" },
    { id: 2, title: "Electric Pulse", artist: "DJ Synth", album: "Neon Nights", duration: "4:12" },
    { id: 3, title: "Acoustic Sunrise", artist: "The Strings", album: "Dawn Sessions", duration: "3:28" },
    { id: 4, title: "Urban Rhythm", artist: "Beat Collective", album: "City Life", duration: "3:55" },
    { id: 5, title: "Jazz Cafe", artist: "Smooth Jazz Trio", album: "Late Night", duration: "5:20" },
    { id: 6, title: "Mountain Echo", artist: "Folk Journey", album: "Wanderlust", duration: "4:05" },
    { id: 7, title: "Digital Dreams", artist: "Cyber Sound", album: "Future Vision", duration: "3:33" },
    { id: 8, title: "Ocean Waves", artist: "Ambient Collective", album: "Serenity", duration: "6:15" },
  ];

  return (
    <div className="pb-32">
      {/* Header */}
      <div className="flex items-end gap-6 mb-8 bg-gradient-accent p-8 rounded-2xl">
        <div className="w-48 h-48 bg-gradient-primary rounded-lg flex items-center justify-center shadow-glow">
          <Heart className="w-24 h-24 fill-current" />
        </div>
        <div>
          <p className="text-sm font-medium mb-2">PLAYLIST</p>
          <h1 className="text-5xl font-bold mb-4">Liked Songs</h1>
          <p className="text-muted-foreground">{likedSongs.length} songs</p>
        </div>
      </div>

      {/* Play Button */}
      <div className="mb-6">
        <button className="w-14 h-14 bg-gradient-primary rounded-full flex items-center justify-center hover-glow">
          <Play className="w-6 h-6 fill-current ml-1" />
        </button>
      </div>

      {/* Songs List */}
      <div className="space-y-1">
        {/* Header Row */}
        <div className="grid grid-cols-[auto_2fr_2fr_1fr_auto] gap-4 px-4 py-2 text-sm text-muted-foreground border-b border-border">
          <div className="w-8">#</div>
          <div>TITLE</div>
          <div>ALBUM</div>
          <div>DATE ADDED</div>
          <div className="w-12 flex justify-end">
            <Clock className="w-4 h-4" />
          </div>
        </div>

        {/* Song Rows */}
        {likedSongs.map((song, index) => (
          <div
            key={song.id}
            className="grid grid-cols-[auto_2fr_2fr_1fr_auto] gap-4 px-4 py-3 rounded-lg hover:bg-secondary/50 cursor-pointer group transition-colors"
          >
            <div className="w-8 text-muted-foreground flex items-center">
              <span className="group-hover:hidden">{index + 1}</span>
              <Play className="w-4 h-4 hidden group-hover:block" />
            </div>
            <div>
              <div className="font-medium text-foreground">{song.title}</div>
              <div className="text-sm text-muted-foreground">{song.artist}</div>
            </div>
            <div className="text-muted-foreground flex items-center">{song.album}</div>
            <div className="text-muted-foreground flex items-center">2 days ago</div>
            <div className="text-muted-foreground flex items-center justify-end">{song.duration}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LikedSongs;
