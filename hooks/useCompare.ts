"use client";
import { useMemo, useState } from "react";
import type { College } from "@/types";
export function useCompare(){
  const [selected,setSelected]=useState<College[]>([]);
  const toggle=(college:College)=>setSelected(prev=>prev.some(c=>c.id===college.id)?prev.filter(c=>c.id!==college.id):prev.length<3?[...prev,college]:prev);
  const remove=(id:string)=>setSelected(prev=>prev.filter(c=>c.id!==id));
  const clear=()=>setSelected([]);
  const ids=useMemo(()=>selected.map(c=>c.id),[selected]);
  return {selected,ids,toggle,remove,clear};
}
