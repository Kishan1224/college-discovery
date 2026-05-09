import { Check, AlertTriangle } from "lucide-react";
import type { College } from "@/types";

export function CompareTable({ colleges }: { colleges: College[] }) {
  const best = {
    rating: Math.max(...colleges.map((college) => college.rating)),
    fees: Math.min(...colleges.map((college) => college.annualFees)),
    placement: Math.max(...colleges.map((college) => college.placementPercent)),
    avg: Math.max(...colleges.map((college) => college.avgPackage)),
  };

  const worst = {
    fees: Math.max(...colleges.map((college) => college.annualFees)),
    placement: Math.min(...colleges.map((college) => college.placementPercent)),
  };

  const cellClass = (value: number, bestValue: number, worstValue?: number) => {
    if (value === bestValue) return "bg-green-50 text-green-700 border-l-4 border-green-500 animate-pulseGlow";
    if (worstValue !== undefined && value === worstValue) return "bg-red-50 text-red-600";
    return "";
  };

  return (
    <div className="overflow-x-auto rounded-2xl border border-border bg-white shadow-card">
      <table className="min-w-full text-sm">
        <thead className="bg-slate-50"><tr><th className="sticky left-0 bg-slate-50 p-3 text-left">Parameter</th>{colleges.map((college) => <th key={college.id} className="p-3 text-left">{college.shortName}</th>)}</tr></thead>
        <tbody>
          <tr className="border-t"><td className="sticky left-0 bg-white p-3">? Rating</td>{colleges.map((college) => <td key={college.id} className={`p-3 ${cellClass(college.rating, best.rating)}`}>{college.rating === best.rating && <Check className="mr-1 inline h-4 w-4" />}{college.rating}</td>)}</tr>
          <tr className="border-t"><td className="sticky left-0 bg-white p-3">?? Annual Fees</td>{colleges.map((college) => <td key={college.id} className={`p-3 ${cellClass(college.annualFees, best.fees, worst.fees)}`}>{college.annualFees === worst.fees && <AlertTriangle className="mr-1 inline h-4 w-4" />}?{college.annualFees.toLocaleString("en-IN")}</td>)}</tr>
          <tr className="border-t"><td className="sticky left-0 bg-white p-3">?? Placement %</td>{colleges.map((college) => <td key={college.id} className={`p-3 ${cellClass(college.placementPercent, best.placement, worst.placement)}`}>{college.placementPercent}%</td>)}</tr>
          <tr className="border-t"><td className="sticky left-0 bg-white p-3">?? Avg Package</td>{colleges.map((college) => <td key={college.id} className={`p-3 ${cellClass(college.avgPackage, best.avg)}`}>{college.avgPackage} LPA</td>)}</tr>
          <tr className="border-t"><td className="sticky left-0 bg-white p-3">?? Location</td>{colleges.map((college) => <td key={college.id} className="p-3">{college.city}, {college.state}</td>)}</tr>
          <tr className="border-t"><td className="sticky left-0 bg-white p-3">??? Type</td>{colleges.map((college) => <td key={college.id} className="p-3">{college.type}</td>)}</tr>
          <tr className="border-t"><td className="sticky left-0 bg-white p-3">?? NAAC Grade</td>{colleges.map((college) => <td key={college.id} className="p-3">{college.accreditation}</td>)}</tr>
        </tbody>
      </table>
    </div>
  );
}
