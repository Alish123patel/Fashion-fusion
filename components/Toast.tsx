"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, AlertCircle, Info, X } from "lucide-react";

export type ToastType = "success" | "error" | "info";

export interface ToastMessage {
  id: string;
  message: string;
  type: ToastType;
}

// Global emitter function
export function toast(message: string, type: ToastType = "info") {
  const event = new CustomEvent("show-toast", {
    detail: { message, type, id: Math.random().toString(36).substring(2, 9) },
  });
  window.dispatchEvent(event);
}

export default function ToastContainer() {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    const handleToastEvent = (e: Event) => {
      const customEvent = e as CustomEvent<ToastMessage>;
      const { id, message, type } = customEvent.detail;
      
      setToasts((prev) => [...prev, { id, message, type }]);

      // Auto-dismiss after 4 seconds
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 4000);
    };

    window.addEventListener("show-toast", handleToastEvent);
    return () => window.removeEventListener("show-toast", handleToastEvent);
  }, []);

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <div className="fixed top-4 left-1/2 -translate-x-1/2 md:left-auto md:right-4 md:translate-x-0 z-[9999] flex flex-col gap-3 pointer-events-none w-full max-w-[320px] px-4 md:px-0">
      <AnimatePresence>
        {toasts.map((t) => {
          const isSuccess = t.type === "success";
          const isError = t.type === "error";
          
          let icon = <Info className="w-5 h-5 text-blue-accent" />;
          let borderColor = "border-blue-accent";
          
          if (isSuccess) {
            icon = <CheckCircle2 className="w-5 h-5 text-green-score" />;
            borderColor = "border-green-score";
          } else if (isError) {
            icon = <AlertCircle className="w-5 h-5 text-red-score" />;
            borderColor = "border-red-score";
          }

          return (
            <motion.div
              key={t.id}
              layout
              initial={{ opacity: 0, y: -20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85, transition: { duration: 0.2 } }}
              className={`bg-white border-l-4 ${borderColor} shadow-modal rounded-[14px] p-4 flex items-start gap-3 pointer-events-auto w-full`}
            >
              <div className="flex-shrink-0 mt-0.5">{icon}</div>
              <div className="flex-1 text-sm font-sans font-medium text-charcoal">
                {t.message}
              </div>
              <button
                onClick={() => removeToast(t.id)}
                className="flex-shrink-0 text-text-muted hover:text-charcoal transition-colors ml-1 p-0.5 rounded-full hover:bg-grey-light"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
