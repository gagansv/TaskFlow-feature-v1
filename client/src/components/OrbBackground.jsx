import React from "react";

export default function OrbBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob bg-purple-300 dark:bg-indigo-600/40"></div>
      <div className="absolute -bottom-40 -left-40 w-80 h-80 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000 bg-yellow-300 dark:bg-cyan-500/40"></div>
      <div className="absolute top-40 left-40 w-80 h-80 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000 bg-pink-300 dark:bg-fuchsia-500/40"></div>
    </div>
  );
}
