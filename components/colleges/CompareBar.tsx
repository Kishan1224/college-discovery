"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import type { College } from "@/types";

export function CompareBar({ colleges, onRemove }: { colleges: College[]; onRemove: (id: string) => void }) {
  const ids = colleges.map((college) => college.id).join(",");

  return (
    <AnimatePresence>
      {colleges.length > 0 && (
        <motion.div initial={{ y: 120 }} animate={{ y: 0 }} exit={{ y: 120 }} className="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-white p-3 shadow-2xl">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
            <div className="flex gap-3 overflow-x-auto">
              {colleges.map((college) => (
                <div key={college.id} className="flex items-center gap-2 rounded-xl border border-border p-2">
                  <div className="relative h-10 w-10 overflow-hidden rounded-lg"><Image src={college.imageUrl} alt={college.shortName} fill className="object-cover" /></div>
                  <p className="max-w-28 truncate text-xs">{college.shortName}</p>
                  <button onClick={() => onRemove(college.id)}><X className="h-4 w-4 text-text-muted" /></button>
                </div>
              ))}
            </div>
            <Button asChild disabled={colleges.length < 2}><Link href={`/colleges/compare?ids=${ids}`}>Compare Now</Link></Button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
