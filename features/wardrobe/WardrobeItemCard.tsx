"use client";

import { useState } from "react";
import { Shirt, Trash2, Watch, Footprints, Layers, Crown, Sparkles, Loader2 } from "lucide-react";

export interface WardrobeItem {
  id: string;
  name: string;
  category: string;
  color?: string;
  tags?: string[];
  created_at: string;
}

interface WardrobeItemCardProps {
  item: WardrobeItem;
  onDelete: (id: string) => Promise<void>;
}

export default function WardrobeItemCard({ item, onDelete }: WardrobeItemCardProps) {
  const [deleting, setDeleting] = useState(false);

  const handleDelete = async () => {
    if (window.confirm(`Are you sure you want to remove "${item.name}"?`)) {
      setDeleting(true);
      try {
        await onDelete(item.id);
      } catch (err) {
        setDeleting(false);
      }
    }
  };

  // Map category to a relevant Lucide icon
  const getCategoryIcon = (category: string) => {
    switch (category?.toLowerCase()) {
      case "top":
        return <Shirt className="w-5 h-5 text-blue-accent" />;
      case "bottom":
        return <Layers className="w-5 h-5 text-green-score" />;
      case "dress":
        return <Crown className="w-5 h-5 text-gold" />;
      case "shoes":
        return <Footprints className="w-5 h-5 text-amber-score" />;
      case "outerwear":
        return <Layers className="w-5 h-5 text-charcoal" />;
      case "accessories":
        return <Watch className="w-5 h-5 text-red-score" />;
      default:
        return <Sparkles className="w-5 h-5 text-blue-accent" />;
    }
  };

  const getCategoryBg = (category: string) => {
    switch (category?.toLowerCase()) {
      case "top":
        return "bg-blue-accent/10";
      case "bottom":
        return "bg-green-score/10";
      case "dress":
        return "bg-gold/15";
      case "shoes":
        return "bg-amber-score/10";
      case "outerwear":
        return "bg-charcoal/5";
      case "accessories":
        return "bg-red-score/10";
      default:
        return "bg-blue-accent/10";
    }
  };

  return (
    <div className="bg-white border border-grey-border rounded-large p-5 flex items-center justify-between shadow-card hover:shadow-card-hover transition-all duration-300 hover:border-grey-border/80 group relative">
      <div className="flex items-center gap-4 flex-1 min-w-0">
        {/* Category Icon Circle */}
        <div className={`w-12 h-12 rounded-full ${getCategoryBg(item.category)} flex items-center justify-center flex-shrink-0`}>
          {getCategoryIcon(item.category)}
        </div>

        {/* Text information */}
        <div className="flex flex-col gap-1 min-w-0">
          <h4 className="font-sans font-bold text-sm text-charcoal truncate pr-2" title={item.name}>
            {item.name}
          </h4>
          <div className="flex items-center gap-2 text-xs text-text-secondary font-medium">
            <span className="capitalize">{item.category}</span>
            {item.color && (
              <>
                <span className="w-1.5 h-1.5 rounded-full bg-grey-border" />
                <span>{item.color}</span>
              </>
            )}
          </div>
          
          {/* Tags list */}
          {item.tags && item.tags.length > 0 && (
            <div className="flex flex-wrap gap-1 mt-1">
              {item.tags.slice(0, 3).map((tag, idx) => (
                <span
                  key={idx}
                  className="bg-grey-light text-[9px] font-bold text-text-secondary rounded-pill px-2 py-0.5 border border-grey-border/30"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Remove Button */}
      <button
        onClick={handleDelete}
        disabled={deleting}
        className="text-text-muted hover:text-red-score p-2 rounded-full hover:bg-red-score/10 transition-colors flex-shrink-0 self-center"
        title="Remove Item"
      >
        {deleting ? (
          <Loader2 className="w-4 h-4 animate-spin text-red-score" />
        ) : (
          <Trash2 className="w-4 h-4" />
        )}
      </button>
    </div>
  );
}
