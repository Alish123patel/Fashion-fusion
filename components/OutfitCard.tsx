"use client";

import { Star, Heart, MessageSquare } from "lucide-react";

export interface OutfitItemDetails {
  top?: string;
  bottom?: string;
  shoes?: string;
  accessories?: string[];
}

interface OutfitCardProps {
  name: string;
  category: string;
  description: string;
  tags: string[];
  rating?: number | string;
  imageUrl?: string;
  items?: OutfitItemDetails;
  onSave?: () => void;
  onGetTips?: () => void;
  showSaveButton?: boolean;
}

export default function OutfitCard({
  name,
  category,
  description,
  tags,
  rating = "4.2",
  imageUrl = "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&auto=format&fit=crop&q=80", // Premium default fashion image
  items,
  onSave,
  onGetTips,
  showSaveButton = true,
}: OutfitCardProps) {
  return (
    <div className="bg-white border border-grey-border rounded-large overflow-hidden shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 flex flex-col w-full max-w-[380px] mx-auto group">
      {/* 1. Image Area */}
      <div className="h-[240px] md:h-[300px] w-full bg-grey-light relative overflow-hidden">
        <img
          src={imageUrl}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        
        {/* Floating Category Pills (Stacked on bottom-left) */}
        {items && (
          <div className="absolute bottom-4 left-4 flex flex-col gap-1.5 max-w-[70%] z-10">
            {items.top && (
              <span className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-charcoal bg-white/90 backdrop-blur-sm rounded-pill w-fit border border-grey-border/10">
                Top: {items.top}
              </span>
            )}
            {items.bottom && (
              <span className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-charcoal bg-white/90 backdrop-blur-sm rounded-pill w-fit border border-grey-border/10">
                Bottom: {items.bottom}
              </span>
            )}
            {items.shoes && (
              <span className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-charcoal bg-white/90 backdrop-blur-sm rounded-pill w-fit border border-grey-border/10">
                Shoes: {items.shoes}
              </span>
            )}
          </div>
        )}

        {/* Rating Badge (Absolute top-right) */}
        <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm px-2.5 py-1 rounded-pill text-[11px] font-bold text-charcoal flex items-center gap-1 border border-grey-border/10 shadow-sm z-10">
          <Star className="w-3.5 h-3.5 fill-star-color text-star-color" />
          <span>{rating}</span>
        </div>
      </div>

      {/* 2. Info Area */}
      <div className="p-5 md:p-6 flex flex-col flex-grow gap-4">
        {/* Category & Name */}
        <div className="flex flex-col gap-1">
          <span className="text-[11px] font-bold uppercase tracking-widest text-text-secondary">
            {category || "CASUAL WEAR"}
          </span>
          <h3 className="font-display font-bold text-2xl text-charcoal leading-tight truncate">
            {name}
          </h3>
        </div>

        {/* Tag Pills */}
        <div className="flex flex-wrap gap-1.5">
          {tags.map((tag, index) => (
            <span
              key={index}
              className="bg-grey-light border border-grey-border/30 text-charcoal rounded-pill px-2.5 py-0.5 text-[11px] font-semibold tracking-wide"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Description */}
        <p className="text-sm text-text-secondary leading-relaxed line-clamp-2">
          {description}
        </p>

        {/* CTA Buttons */}
        <div className="flex items-center gap-2 mt-auto pt-2">
          <button
            onClick={onGetTips}
            className="flex-1 bg-charcoal hover:bg-charcoal/90 text-white rounded-pill py-2.5 text-xs font-bold uppercase tracking-wider transition-all duration-200 flex items-center justify-center gap-1.5 border border-transparent shadow-sm"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            AI Tips
          </button>
          
          {showSaveButton && (
            <button
              onClick={onSave}
              className="flex-1 bg-neon-green hover:bg-charcoal text-charcoal hover:text-white rounded-pill py-2.5 text-xs font-bold uppercase tracking-wider transition-all duration-200 flex items-center justify-center gap-1.5 shadow-sm"
            >
              <Heart className="w-3.5 h-3.5 fill-current" />
              Save Outfit
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
