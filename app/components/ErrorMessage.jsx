"use client";

import { motion } from "framer-motion";
import { AlertCircle } from "lucide-react";

export default function ErrorMessage({ message, onDismiss }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-red-500/10 border border-red-500/30 rounded-xl p-4 max-w-md mx-auto mt-6"
    >
      <div className="flex items-center gap-3">
        <AlertCircle className="w-5 h-5 text-red-400" />
        <p className="text-red-300 text-sm flex-1">{message}</p>
        {onDismiss && (
          <button
            onClick={onDismiss}
            className="text-red-400 hover:text-red-300 text-xl"
          >
            ×
          </button>
        )}
      </div>
    </motion.div>
  );
}
