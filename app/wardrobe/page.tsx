"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import AddItemForm from "@/features/wardrobe/AddItemForm";
import WardrobeItemCard, { WardrobeItem } from "@/features/wardrobe/WardrobeItemCard";
import { toast } from "@/components/Toast";
import { Search, Plus, Shirt, Loader2, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function WardrobePage() {
  const router = useRouter();
  const supabase = createClient();

  const [items, setItems] = useState<WardrobeItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("All");

  const categories = ["All", "Top", "Bottom", "Dress", "Shoes", "Outerwear", "Accessories"];

  const fetchItems = useCallback(async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        router.push("/login");
        return;
      }

      const { data, error } = await supabase
        .from("wardrobe_items")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });

      if (error) throw error;
      setItems(data || []);
    } catch (err) {
      console.error(err);
      toast("Failed to fetch wardrobe catalog.", "error");
    } finally {
      setLoading(false);
    }
  }, [supabase, router]);

  useEffect(() => {
    fetchItems();
  }, [fetchItems]);

  const handleDeleteItem = async (id: string) => {
    const { error } = await supabase
      .from("wardrobe_items")
      .delete()
      .eq("id", id);

    if (error) {
      toast(error.message, "error");
      throw error;
    } else {
      toast("Clothing item removed.", "success");
      setItems((prev) => prev.filter((item) => item.id !== id));
    }
  };

  const filteredItems = items.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTab = activeTab === "All" || item.category?.toLowerCase() === activeTab.toLowerCase();
    return matchesSearch && matchesTab;
  });

  return (
    <div className="flex flex-col gap-8 animate-fade-up">
      {/* Page Header */}
      <div className="flex justify-between items-end border-b border-grey-border pb-6">
        <div className="flex flex-col gap-1.5">
          <Link
            href="/dashboard"
            className="text-xs font-bold text-text-secondary hover:text-charcoal flex items-center gap-1 mb-2 transition-colors w-fit"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Dashboard
          </Link>
          <h1 className="font-display font-black text-4xl sm:text-5xl text-charcoal leading-tight">
            My Wardrobe
          </h1>
        </div>
        {!showAddForm && (
          <button
            onClick={() => setShowAddForm(true)}
            className="bg-neon-green hover:bg-charcoal text-charcoal hover:text-white px-5 py-3 rounded-pill text-xs font-bold uppercase tracking-wider transition-all duration-200 hover:-translate-y-0.5 flex items-center gap-1.5 shadow-card"
          >
            <Plus className="w-4 h-4" /> Add Item
          </button>
        )}
      </div>

      {/* Add Item Form Slide down */}
      {showAddForm && (
        <div className="mb-6">
          <AddItemForm
            onItemAdded={() => {
              setShowAddForm(false);
              fetchItems();
            }}
            onCancel={() => setShowAddForm(false)}
          />
        </div>
      )}

      {/* Search and Tabs Row */}
      <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
        {/* Search */}
        <div className="relative max-w-sm w-full">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
          <input
            type="text"
            placeholder="Search wardrobe items..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-grey-light border border-transparent rounded-inputs py-2.5 pl-11 pr-4 text-sm focus:bg-white focus:border-blue-accent outline-none transition-all duration-200 text-charcoal"
          />
        </div>

        {/* Category Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-none -mx-4 px-4 md:mx-0 md:px-0">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`px-4 py-2.5 rounded-pill border text-xs font-semibold whitespace-nowrap transition-all duration-200 ${
                activeTab === cat
                  ? "bg-blue-accent border-blue-accent text-white shadow-sm"
                  : "bg-white border-grey-border text-charcoal hover:border-charcoal"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Loading state */}
      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 gap-3">
          <Loader2 className="w-8 h-8 text-blue-accent animate-spin" />
          <span className="text-sm font-semibold text-text-secondary">Loading wardrobe...</span>
        </div>
      ) : filteredItems.length === 0 ? (
        /* Empty State */
        <div className="bg-grey-light/35 border border-dashed border-grey-border rounded-large p-12 text-center flex flex-col items-center justify-center gap-5 max-w-[480px] mx-auto w-full">
          <div className="w-14 h-14 rounded-full bg-charcoal/5 flex items-center justify-center text-text-secondary">
            <Shirt className="w-6 h-6" />
          </div>
          <div className="flex flex-col gap-2">
            <h3 className="font-display font-bold text-2xl text-charcoal">No Clothes Listed</h3>
            <p className="text-xs text-text-secondary font-medium px-4 leading-relaxed">
              {searchQuery || activeTab !== "All"
                ? "No cataloged wardrobe items match your current search queries or filters."
                : "You haven't added any items to your digital wardrobe yet. Start scanning to digitize your items!"}
            </p>
          </div>
          {!showAddForm && (
            <button
              onClick={() => setShowAddForm(true)}
              className="bg-charcoal hover:bg-charcoal/90 text-white rounded-pill px-6 py-3 text-xs font-bold uppercase tracking-wider transition-colors shadow-sm"
            >
              Add First Item
            </button>
          )}
        </div>
      ) : (
        /* Wardrobe Items Grid */
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredItems.map((item) => (
            <WardrobeItemCard key={item.id} item={item} onDelete={handleDeleteItem} />
          ))}
        </div>
      )}
    </div>
  );
}
