import { Play } from "lucide-react";

interface AlbumCardProps {
  title: string;
  artist: string;
  coverEmoji: string;
}

const AlbumCard = ({ title, artist, coverEmoji }: AlbumCardProps) => {
  return (
    <div className="group relative bg-card glass-card p-4 rounded-xl hover-glow cursor-pointer">
      <div className="aspect-square bg-gradient-accent rounded-lg mb-4 flex items-center justify-center text-6xl relative overflow-hidden">
        {coverEmoji}
        <button className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <div className="w-14 h-14 bg-gradient-primary rounded-full flex items-center justify-center shadow-glow">
            <Play className="w-6 h-6 fill-current ml-1" />
          </div>
        </button>
      </div>
      <h3 className="font-semibold text-sm mb-1 truncate">{title}</h3>
      <p className="text-xs text-muted-foreground truncate">{artist}</p>
    </div>
  );
};

export default AlbumCard;
