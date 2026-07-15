"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Shirt, Layers, Footprints, Watch, Plus, HelpCircle, Save, CheckCircle2 } from "lucide-react";
import { toast } from "@/components/Toast";
import { WardrobeItem } from "@/features/wardrobe/WardrobeItemCard";

interface MixMatchCanvasProps {
  onOutfitSaved: () => void;
}

export default function MixMatchCanvas({ onOutfitSaved }: MixMatchCanvasProps) {
  const supabase = createClient();
  const [wardrobe, setWardrobe] = useState<WardrobeItem[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Custom outfit compilation slots
  const [selectedTop, setSelectedTop] = useState<WardrobeItem | null>(null);
  const [selectedBottom, setSelectedBottom] = useState<WardrobeItem | null>(null);
  const [selectedShoes, setSelectedShoes] = useState<WardrobeItem | null>(null);
  const [selectedOuterwear, setSelectedOuterwear] = useState<WardrobeItem | null>(null);
  const [selectedAccessory, setSelectedAccessory] = useState<WardrobeItem | null>(null);
  
  const [outfitName, setOutfitName] = useState("");
  const [stylingNotes, setStylingNotes] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetchWardrobe = async () => {
      try {
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) return;

        const { data, error } = await supabase
          .from("wardrobe_items")
          .select("*")
          .eq("user_id", user.id);

        if (error) throw error;
        setWardrobe(data || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchWardrobe();
  }, [supabase]);

  const getItemsByCategory = (cat: string) => {
    return wardrobe.filter((item) => item.category?.toLowerCase() === cat.toLowerCase());
  };

  const handleSaveOutfit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTop && !selectedBottom && !selectedShoes) {
      toast("Please select at least one core item (Top, Bottom, or Shoes) to compile an outfit.", "error");
      return;
    }
    if (!outfitName.trim()) {
      toast("Please name your outfit.", "error");
      return;
    }

    setSaving(true);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("Unauthenticated user");

      const compiledItems = {
        top: selectedTop ? selectedTop.name : undefined,
        bottom: selectedBottom ? selectedBottom.name : undefined,
        shoes: selectedShoes ? selectedShoes.name : undefined,
        outerwear: selectedOuterwear ? selectedOuterwear.name : undefined,
        accessories: selectedAccessory ? [selectedAccessory.name] : undefined,
        colors: [
          selectedTop?.color,
          selectedBottom?.color,
          selectedShoes?.color,
        ].filter(Boolean) as string[],
      };

      const { error } = await supabase.from("saved_outfits").insert({
        user_id: user.id,
        occasion: "Custom Mix & Match",
        items: compiledItems,
        ai_suggestion: stylingNotes.trim() || "Hand-styled in wardrobe canvas.",
      });

      if (error) throw error;

      toast("Outfit combination saved!", "success");
      onOutfitSaved();
      
      // Reset canvas
      setSelectedTop(null);
      setSelectedBottom(null);
      setSelectedShoes(null);
      setSelectedOuterwear(null);
      setSelectedAccessory(null);
      setOutfitName("");
      setStylingNotes("");
    } catch (err: any) {
      toast(err.message || "Failed to save outfit.", "error");
    } finally {
      setSaving(false);
    }
  };

  const SlotSelector = ({
    category,
    label,
    icon: Icon,
    selectedItem,
    setSelectedItem,
  }: {
    category: string;
    label: string;
    icon: any;
    selectedItem: WardrobeItem | null;
    setSelectedItem: (item: WardrobeItem | null) => void;
  }) => {
    const categoryItems = getItemsByCategory(category);

    return (
      <div className="flex flex-col gap-1.5 flex-1 min-w-[200px] bg-grey-light/35 border border-grey-border rounded-medium p-4 transition-all duration-200 hover:border-grey-border/80">
        <span className="text-[10px] uppercase tracking-wider font-bold text-text-secondary flex items-center gap-1.5">
          <Icon className="w-3.5 h-3.5 text-blue-accent" />
          {label}
        </span>
        
        {categoryItems.length === 0 ? (
          <div className="text-center py-4 text-xs font-semibold text-text-muted">
            No {category}s listed
          </div>
        ) : (
          <select
            value={selectedItem?.id || ""}
            onChange={(e) => {
              const item = categoryItems.find((i) => i.id === e.target.value);
              setSelectedItem(item || null);
            }}
            className="w-full bg-white border border-grey-border rounded-inputs py-2 px-3 text-xs outline-none text-charcoal font-sans font-medium"
          >
            <option value="">Select {label}...</option>
            {categoryItems.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name} {item.color ? `(${item.color})` : ""}
              </option>
            ))}
          </select>
        )}

        {selectedItem && (
          <div className="mt-2 text-xs flex justify-between items-center bg-white px-2 py-1.5 rounded-inputs border border-grey-border/60">
            <span className="font-bold text-charcoal truncate pr-2">{selectedItem.name}</span>
            <button
              onClick={() => setSelectedItem(null)}
              className="text-text-muted hover:text-red-score p-0.5 rounded-full hover:bg-grey-light"
              title="Clear Slot"
            >
              <XIcon className="w-3 h-3" />
            </button>
          </div>
        )}
      </div>
    );
  };

  const XIcon = ({ className }: { className?: string }) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
  );

  return (
    <div className="bg-white border border-grey-border rounded-large p-6 md:p-8 shadow-card flex flex-col gap-6 w-full animate-fade-up">
      <div>
        <h3 className="font-display font-bold text-2xl text-charcoal">Interactive Outfit Canvas</h3>
        <p className="text-xs text-text-secondary mt-0.5 font-medium">
          Mix & match garments from your digital wardrobe catalog.
        </p>
      </div>

      {loading ? (
        <div className="text-center py-8 text-xs font-semibold text-text-secondary animate-pulse">
          Loading wardrobe items...
        </div>
      ) : (
        <form onSubmit={handleSaveOutfit} className="flex flex-col lg:flex-row gap-8 items-stretch">
          {/* Visual slots builder */}
          <div className="flex-1 flex flex-col gap-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <SlotSelector
                category="Top"
                label="Garment Top"
                icon={Shirt}
                selectedItem={selectedTop}
                setSelectedItem={setSelectedTop}
              />
              <SlotSelector
                category="Bottom"
                label="Garment Bottom"
                icon={Layers}
                selectedItem={selectedBottom}
                setSelectedItem={setSelectedBottom}
              />
              <SlotSelector
                category="Shoes"
                label="Footwear"
                icon={Footprints}
                selectedItem={selectedShoes}
                setSelectedItem={setSelectedShoes}
              />
              <SlotSelector
                category="Outerwear"
                label="Outerwear Coat"
                icon={Layers}
                selectedItem={selectedOuterwear}
                setSelectedItem={setSelectedOuterwear}
              />
              <SlotSelector
                category="Accessories"
                label="Accessory Piece"
                icon={Watch}
                selectedItem={selectedAccessory}
                setSelectedItem={setSelectedAccessory}
              />
            </div>

            {/* Visual Canvas coordinates layout (Desktop representation) */}
            <div className="hidden sm:flex border border-dashed border-grey-border rounded-medium p-6 bg-grey-light/25 flex-col items-center justify-center min-h-[220px] gap-3">
              <span className="text-[10px] uppercase tracking-widest font-bold text-text-secondary/70 mb-2">
                Canvas Preview
              </span>
              
              <div className="flex flex-col items-center gap-3 w-full max-w-[280px]">
                {/* Top slot indicator */}
                <div className={`w-full py-2 px-4 border text-center text-xs font-bold rounded-inputs transition-colors ${
                  selectedTop ? "bg-blue-accent/5 border-blue-accent text-charcoal shadow-sm" : "border-grey-border text-text-muted bg-white"
                }`}>
                  {selectedTop ? `👕 ${selectedTop.name}` : "[ Empty Top Slot ]"}
                </div>
                
                {/* Bottom slot indicator */}
                <div className={`w-full py-2 px-4 border text-center text-xs font-bold rounded-inputs transition-colors ${
                  selectedBottom ? "bg-green-score/5 border-green-score text-charcoal shadow-sm" : "border-grey-border text-text-muted bg-white"
                }`}>
                  {selectedBottom ? `👖 ${selectedBottom.name}` : "[ Empty Bottom Slot ]"}
                </div>

                {/* Shoes slot indicator */}
                <div className={`w-full py-2 px-4 border text-center text-xs font-bold rounded-inputs transition-colors ${
                  selectedShoes ? "bg-amber-score/5 border-amber-score text-charcoal shadow-sm" : "border-grey-border text-text-muted bg-white"
                }`}>
                  {selectedShoes ? `👟 ${selectedShoes.name}` : "[ Empty Shoes Slot ]"}
                </div>
              </div>
            </div>
          </div>

          {/* Form parameters */}
          <div className="w-full lg:w-[280px] flex flex-col gap-4 border-t lg:border-t-0 lg:border-l border-grey-border pt-6 lg:pt-0 lg:pl-6 justify-between">
            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs uppercase tracking-wider font-bold text-charcoal" htmlFor="outfitName">
                  Outfit Name
                </label>
                <input
                  id="outfitName"
                  type="text"
                  placeholder="e.g. My Saturday Outfit"
                  value={outfitName}
                  onChange={(e) => setOutfitName(e.target.value)}
                  className="w-full bg-grey-light border border-transparent rounded-inputs py-2.5 px-4 text-xs focus:bg-white focus:border-blue-accent outline-none transition-all duration-200 text-charcoal"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs uppercase tracking-wider font-bold text-charcoal" htmlFor="stylingNotes">
                  Styling Notes
                </label>
                <textarea
                  id="stylingNotes"
                  placeholder="e.g. Roll sleeves twice. Looks great with beige socks."
                  value={stylingNotes}
                  onChange={(e) => setStylingNotes(e.target.value)}
                  rows={4}
                  className="w-full bg-grey-light border border-transparent rounded-inputs py-2.5 px-4 text-xs focus:bg-white focus:border-blue-accent outline-none transition-all duration-200 text-charcoal resize-none"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={saving || (!selectedTop && !selectedBottom && !selectedShoes)}
              className="bg-neon-green hover:bg-charcoal disabled:bg-charcoal/30 text-charcoal hover:text-white rounded-pill w-full py-3.5 text-xs font-bold uppercase tracking-wider transition-all duration-200 flex items-center justify-center gap-2 mt-4"
            >
              {saving ? "Saving combination..." : "Save Combination"}
              {!saving && <Save className="w-4 h-4" />}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
