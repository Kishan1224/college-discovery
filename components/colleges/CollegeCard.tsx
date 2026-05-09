"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Heart, MapPin, Star } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/lib/utils";
import type { College } from "@/types";

type Props = {
  college: College;
  compared?: boolean;
  onToggleCompare?: (college: College) => void;
  onToggleSave?: (collegeId: string) => Promise<void> | void;
  isSaved?: boolean;
};

export function CollegeCard({ college, compared = false, onToggleCompare, onToggleSave, isSaved = false }: Props) {
  const [heartPop, setHeartPop] = useState(false);

  return (
    <motion.article whileHover={{ scale: 1.02 }} transition={{ duration: 0.2 }} className={`group overflow-hidden rounded-2xl border bg-white shadow-card transition-all duration-200 hover:-translate-y-1 hover:shadow-hover ${compared ? "border-primary ring-2 ring-primary/30" : "border-border hover:border-l-4 hover:border-l-primary"}`}>
      <div className="relative h-48">
        <Image src={college.imageUrl} alt={college.name} fill className="object-cover" />
        <span className="absolute left-3 top-3 rounded-full bg-primary px-2 py-1 text-xs text-white">#{college.ranking ?? "-"}</span>
        <span className="absolute right-3 top-3 rounded-full bg-white px-2 py-1 text-xs font-semibold">{college.accreditation}</span>
      </div>
      <div className="p-4">
        <h3 className="line-clamp-2 font-heading text-lg font-bold">{college.name}</h3>
        <p className="mt-1 flex items-center gap-1 text-sm text-text-muted"><MapPin className="h-4 w-4" />{college.city}, {college.state}</p>
        <p className="mt-1 flex items-center gap-1 text-sm"><Star className="h-4 w-4 fill-amber-400 text-amber-400" />{college.rating.toFixed(1)} ({college.totalReviews})</p>

        <div className="mt-3 grid grid-cols-3 gap-2 rounded-xl bg-slate-50 p-2 text-xs">
          <div><p className="text-text-muted">Fees</p><p className="font-semibold">{formatCurrency(college.annualFees)}</p></div>
          <div><p className="text-text-muted">Placement</p><p className="font-semibold">{college.placementPercent}%</p></div>
          <div><p className="text-text-muted">Pkg</p><p className="font-semibold">{college.avgPackage} LPA</p></div>
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          {college.courses?.slice(0, 2).map((course) => <span key={course.id} className="rounded-full bg-indigo-50 px-2 py-1 text-xs text-primary">{course.name}</span>)}
        </div>

        <div className="mt-4 flex items-center gap-2">
          <Button variant="outline" className="text-xs" onClick={() => onToggleCompare?.(college)}>Compare</Button>
          <Button asChild className="flex-1"><Link href={`/colleges/${college.slug}`}>View Details</Link></Button>
          <motion.button whileTap={{ scale: 0.97 }} animate={heartPop ? { scale: [1, 1.25, 1] } : { scale: 1 }} onAnimationComplete={() => setHeartPop(false)} onClick={() => { setHeartPop(true); onToggleSave?.(college.id); }} className="rounded-xl border border-border p-2">
            <Heart className={`h-4 w-4 ${isSaved ? "fill-red-500 text-red-500" : "text-text-muted"}`} />
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
}
