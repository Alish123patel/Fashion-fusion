"use client";

import { useState, useRef } from "react";
import { createClient } from "@/lib/supabase/client";
import { Upload, X, Sparkles, Loader2, Plus, CornerDownRight } from "lucide-react";
import { toast } from "@/components/Toast";

interface AddItemFormProps {
  onItemAdded: () => void;
  onCancel: () => void;
}

export default function AddItemForm({ onItemAdded, onCancel }: AddItemFormProps) {
  const supabase = createClient();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [name, setName] = useState("");
  const [category, setCategory] = useState("Top");
  const [color, setColor] = useState("");
  const [tagsInput, setTagsInput] = useState("");
  
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [dragActive, setDragActive] = useState(false);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const processFile = async (file: File) => {
    // Validate file type
    if (!["image/jpeg", "image/png"].includes(file.type)) {
      toast("Please upload a JPG or PNG image.", "error");
      return;
    }
    // Validate file size (10MB limit)
    if (file.size > 10 * 1024 * 1024) {
      toast("Image must be smaller than 10MB.", "error");
      return;
    }

    setImageFile(file);
    const reader = new FileReader();
    reader.onloadend = () => {
      setImagePreview(reader.result as string);
      analyzeImage(reader.result as string, file.type);
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const analyzeImage = async (base64String: string, mimeType: string) => {
    setAnalyzing(true);
    // Extract raw base64 data
    const base64Data = base64String.split(",")[1];
    
    try {
      const response = await fetch("/api/wardrobe/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          imageBase64: base64Data,
          mimeType: mimeType,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to analyze image");
      }

      const result = await response.json();
      
      if (result.name) setName(result.name);
      if (result.category) setCategory(result.category);
      if (result.color) setColor(result.color);
      if (result.tags) setTagsInput(result.tags.join(", "));
      
      toast("AI analyzed clothing item details!", "success");
    } catch (err) {
      console.error(err);
      toast("Failed to run AI tagging. You can still fill it manually.", "info");
    } finally {
      setAnalyzing(false);
    }
  };

  const handleSaveItem = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      toast("Item name is required.", "error");
      return;
    }

    setSaving(true);

    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("No authenticated user found");

      const tags = tagsInput
        .split(",")
        .map((t) => t.trim().toLowerCase())
        .filter((t) => t.length > 0);

      const { error } = await supabase.from("wardrobe_items").insert({
        user_id: user.id,
        name: name.trim(),
        category,
        color: color.trim() || null,
        tags: tags.length > 0 ? tags : null,
      });

      if (error) throw error;

      toast("Item added to wardrobe!", "success");
      onItemAdded();
      
      // Reset form
      setName("");
      setCategory("Top");
      setColor("");
      setTagsInput("");
      setImageFile(null);
      setImagePreview(null);
    } catch (err: any) {
      toast(err.message || "Failed to save item.", "error");
    } finally {
      setSaving(false);
    }
  };

  const clearImage = () => {
    setImageFile(null);
    setImagePreview(null);
  };

  return (
    <div className="bg-white border border-grey-border rounded-large p-6 md:p-8 shadow-modal animate-fade-up max-w-[720px] mx-auto w-full">
      <div className="flex justify-between items-center border-b border-grey-border pb-4 mb-6">
        <h2 className="font-display font-bold text-2xl text-charcoal flex items-center gap-2">
          <Plus className="w-5 h-5 text-blue-accent" />
          Add Wardrobe Item
        </h2>
        <button
          onClick={onCancel}
          className="text-text-muted hover:text-charcoal p-1.5 rounded-full hover:bg-grey-light transition-colors"
        >
          <X className="w-4.5 h-4.5" />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        {/* Left column: Image drag & drop */}
        <div className="md:col-span-5 flex flex-col gap-3">
          <label className="text-xs uppercase tracking-wider font-bold text-charcoal">
            AI Scan (Optional)
          </label>
          
          {imagePreview ? (
            <div className="relative border border-grey-border rounded-medium overflow-hidden h-[240px] flex items-center justify-center bg-grey-light group">
              <img
                src={imagePreview}
                alt="Upload preview"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-charcoal/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <button
                  type="button"
                  onClick={clearImage}
                  className="bg-white/90 hover:bg-white text-charcoal p-2 rounded-full shadow-md transition-transform duration-200 hover:scale-105"
                  title="Remove Image"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              {analyzing && (
                <div className="absolute inset-0 bg-white/80 backdrop-blur-sm flex flex-col items-center justify-center gap-3">
                  <Loader2 className="w-8 h-8 text-blue-accent animate-spin" />
                  <span className="text-xs font-bold text-charcoal animate-pulse">
                    AI Auto-Tagging...
                  </span>
                </div>
              )}
            </div>
          ) : (
            <div
              onDragEnter={handleDrag}
              onDragOver={handleDrag}
              onDragLeave={handleDrag}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`border-2 border-dashed rounded-medium h-[240px] flex flex-col items-center justify-center text-center p-6 cursor-pointer transition-all duration-200 ${
                dragActive
                  ? "border-blue-accent bg-blue-accent/5"
                  : "border-grey-border hover:border-text-secondary bg-grey-light/35"
              }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="image/png, image/jpeg"
                onChange={handleFileChange}
                className="hidden"
              />
              <Upload className="w-8 h-8 text-text-muted mb-3" />
              <p className="text-xs font-bold text-charcoal leading-tight">
                Drag & drop clothing photo
              </p>
              <p className="text-[10px] text-text-muted mt-1 leading-normal px-4">
                JPG or PNG. Max 10MB. Dropping triggers AI detail auto-fill.
              </p>
            </div>
          )}
        </div>

        {/* Right column: Form details */}
        <form onSubmit={handleSaveItem} className="md:col-span-7 flex flex-col gap-4 justify-between">
          <div className="flex flex-col gap-4">
            {/* Item Name */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs uppercase tracking-wider font-bold text-charcoal" htmlFor="itemName">
                Item Name
              </label>
              <input
                id="itemName"
                type="text"
                placeholder="e.g. Linen Oxford Shirt"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full bg-grey-light border border-transparent rounded-inputs py-2.5 px-4 text-sm focus:bg-white focus:border-blue-accent outline-none transition-all duration-200 text-charcoal"
              />
            </div>

            {/* Grid for Category & Color */}
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs uppercase tracking-wider font-bold text-charcoal" htmlFor="category">
                  Category
                </label>
                <select
                  id="category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full bg-grey-light border border-transparent rounded-inputs py-2.5 px-3 text-sm focus:bg-white focus:border-blue-accent outline-none transition-all duration-200 text-charcoal font-sans"
                >
                  <option value="Top">Top</option>
                  <option value="Bottom">Bottom</option>
                  <option value="Dress">Dress</option>
                  <option value="Shoes">Shoes</option>
                  <option value="Outerwear">Outerwear</option>
                  <option value="Accessories">Accessories</option>
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs uppercase tracking-wider font-bold text-charcoal" htmlFor="color">
                  Primary Color
                </label>
                <input
                  id="color"
                  type="text"
                  placeholder="e.g. Navy Blue"
                  value={color}
                  onChange={(e) => setColor(e.target.value)}
                  className="w-full bg-grey-light border border-transparent rounded-inputs py-2.5 px-4 text-sm focus:bg-white focus:border-blue-accent outline-none transition-all duration-200 text-charcoal"
                />
              </div>
            </div>

            {/* Tags Input */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs uppercase tracking-wider font-bold text-charcoal" htmlFor="tags">
                Style Tags (Comma separated)
              </label>
              <input
                id="tags"
                type="text"
                placeholder="e.g. casual, summer, linen, light"
                value={tagsInput}
                onChange={(e) => setTagsInput(e.target.value)}
                className="w-full bg-grey-light border border-transparent rounded-inputs py-2.5 px-4 text-sm focus:bg-white focus:border-blue-accent outline-none transition-all duration-200 text-charcoal"
              />
            </div>
          </div>

          {/* Form Actions */}
          <div className="flex justify-end gap-3 mt-4 border-t border-grey-border pt-4">
            <button
              type="button"
              onClick={onCancel}
              className="text-xs font-bold uppercase tracking-wider text-charcoal hover:bg-grey-light rounded-pill px-5 py-3 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving || analyzing}
              className="bg-neon-green hover:bg-charcoal text-charcoal hover:text-white rounded-pill px-6 py-3 text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all duration-200"
            >
              {saving ? "Saving Item..." : "Save to Wardrobe"}
              {!saving && <Sparkles className="w-3.5 h-3.5 fill-current" />}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
