import { useParams } from "react-router-dom";
import { Play, Clock, MoreHorizontal } from "lucide-react";

const PlaylistDetail = () => {
  const { id } = useParams();

  // Mock data based on playlist ID
  const playlistData: Record<string, any> = {
    "playlist-1": {
      name: "My Playlist #1",
      emoji: "🎵",
      description: "Your personal collection",
      songs: [
        { id: 1, title: "Summer Breeze", artist: "Coastal Vibes", album: "Beach Life", duration: "3:22" },
        { id: 2, title: "Night Drive", artist: "Retro Wave", album: "Synthwave", duration: "4:15" },
      ],
    },
    "chill-vibes": {
      name: "Chill Vibes",
      emoji: "☁️",
      description: "Relaxing music for peaceful moments",
      songs: [
        { id: 1, title: "Gentle Rain", artist: "Ambient Sounds", album: "Nature", duration: "5:30" },
        { id: 2, title: "Soft Piano", artist: "Classical Mood", album: "Serenity", duration: "4:45" },
        { id: 3, title: "Cloud Nine", artist: "Lofi Dreams", album: "Floating", duration: "3:18" },
      ],
    },
    "workout-mix": {
      name: "Workout Mix",
      emoji: "💪",
      description: "High energy tracks for your workout",
      songs: [
        { id: 1, title: "Power Up", artist: "Energy Beats", album: "Motivation", duration: "3:55" },
        { id: 2, title: "Beast Mode", artist: "Gym Anthems", album: "Strength", duration: "4:20" },
        { id: 3, title: "No Limits", artist: "Workout Kings", album: "Push", duration: "3:40" },
      ],
    },
    "focus": {
      name: "Focus",
      emoji: "🧘",
      description: "Music to help you concentrate",
      songs: [
        { id: 1, title: "Deep Focus", artist: "Study Beats", album: "Concentration", duration: "6:00" },
        { id: 2, title: "Flow State", artist: "Productivity", album: "Work Mode", duration: "5:15" },
      ],
    },
  };

  const playlist = playlistData[id || ""] || playlistData["playlist-1"];

  return (
    <div className="pb-32">
      {/* Header */}
      <div className="flex items-end gap-6 mb-8 bg-gradient-hero p-8 rounded-2xl">
        <div className="w-48 h-48 bg-gradient-accent rounded-lg flex items-center justify-center text-6xl">
          {playlist.emoji}
        </div>
        <div>
          <p className="text-sm font-medium mb-2">PLAYLIST</p>
          <h1 className="text-5xl font-bold mb-4">{playlist.name}</h1>
          <p className="text-muted-foreground mb-2">{playlist.description}</p>
          <p className="text-sm text-muted-foreground">{playlist.songs.length} songs</p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center gap-4 mb-6">
        <button className="w-14 h-14 bg-gradient-primary rounded-full flex items-center justify-center hover-glow">
          <Play className="w-6 h-6 fill-current ml-1" />
        </button>
        <button className="text-muted-foreground hover:text-foreground transition-colors">
          <MoreHorizontal className="w-6 h-6" />
        </button>
      </div>

      {/* Songs List */}
      <div className="space-y-1">
        {/* Header Row */}
        <div className="grid grid-cols-[auto_2fr_2fr_auto] gap-4 px-4 py-2 text-sm text-muted-foreground border-b border-border">
          <div className="w-8">#</div>
          <div>TITLE</div>
          <div>ALBUM</div>
          <div className="w-12 flex justify-end">
            <Clock className="w-4 h-4" />
          </div>
        </div>

        {/* Song Rows */}
        {playlist.songs.map((song: any, index: number) => (
          <div
            key={song.id}
            className="grid grid-cols-[auto_2fr_2fr_auto] gap-4 px-4 py-3 rounded-lg hover:bg-secondary/50 cursor-pointer group transition-colors"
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
            <div className="text-muted-foreground flex items-center justify-end">{song.duration}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PlaylistDetail;
