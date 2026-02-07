import React from "react";

const styles = {
  open: "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-200",
  in_progress: "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300",
  submitted: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300",
};

const labels = {
  open: "Open",
  in_progress: "In Progress",
  submitted: "Submitted",
};

export default function StatusBadge({ status }) {
  return <span className={`badge ${styles[status]}`}>{labels[status]}</span>;
}
