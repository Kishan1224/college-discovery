"use client";
import { useState } from "react";
export function useSaved(initial:string[]=[]){
  const [savedIds,setSavedIds]=useState<string[]>(initial);
  const toggleLocal=(id:string)=>setSavedIds(p=>p.includes(id)?p.filter(x=>x!==id):[...p,id]);
  const isSaved=(id:string)=>savedIds.includes(id);
  return {savedIds,toggleLocal,isSaved,setSavedIds};
}
