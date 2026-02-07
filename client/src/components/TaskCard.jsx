import React, { useEffect, useMemo, useState } from "react";
import StatusBadge from "./StatusBadge.jsx";

function formatDate(dateStr) {
  const date = new Date(dateStr);
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  }).format(date);
}

function formatCountdown(ms) {
  if (ms <= 0) return "00:00:00";
  const totalSeconds = Math.floor(ms / 1000);
  const hours = String(Math.floor(totalSeconds / 3600)).padStart(2, "0");
  const minutes = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, "0");
  const seconds = String(totalSeconds % 60).padStart(2, "0");
  return `${hours}:${minutes}:${seconds}`;
}

export default function TaskCard({ task, onAccept, onSubmit }) {
  const [link, setLink] = useState(task.submissionLink || "");
  const [now, setNow] = useState(Date.now());
  const [isExpanded, setIsExpanded] = useState(false);
  const acceptedAt = task.acceptedAt ? new Date(task.acceptedAt).getTime() : null;

  useEffect(() => {
    if (task.status !== "in_progress") return;
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, [task.status]);

  const remainingMs = useMemo(() => {
    if (!acceptedAt) return 0;
    return acceptedAt + 24 * 60 * 60 * 1000 - now;
  }, [acceptedAt, now]);

  const expired = task.status === "in_progress" && remainingMs <= 0;
  const description = task.description || "No description provided.";
  const previewLimit = 160;
  const isLongDescription = description.length > previewLimit;
  const displayedDescription =
    isExpanded || !isLongDescription
      ? description
      : `${description.slice(0, previewLimit)}...`;

  return (
    <div className="card p-6 md:p-7 flex flex-col gap-5 shadow-card dark:shadow-card-dark">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="font-display text-xl font-semibold text-ink dark:text-ink-dark">
            {task.title}
          </h3>
          <p className="text-sm text-mute dark:text-mute-dark mt-1">
            Deadline: {formatDate(task.deadline)}
          </p>
        </div>
        <StatusBadge status={task.status} />
      </div>

      <div className="space-y-2">
        <p className="text-sm text-slate-600 dark:text-slate-300 whitespace-pre-line">
          {displayedDescription}
        </p>
        {isLongDescription && (
          <button
            type="button"
            onClick={() => setIsExpanded((prev) => !prev)}
            className="text-xs font-semibold text-slate-600 dark:text-slate-300 underline underline-offset-4"
          >
            {isExpanded ? "Read less" : "Read more"}
          </button>
        )}
      </div>

      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs text-mute dark:text-mute-dark uppercase tracking-wide">Payment</p>
          <p className="text-lg font-semibold text-ink dark:text-ink-dark">${task.payment}</p>
        </div>
        {task.status === "in_progress" && (
          <div className="text-right">
            <p className="text-xs text-mute dark:text-mute-dark uppercase tracking-wide">
              Time left
            </p>
            <p
              className={`text-lg font-semibold ${
                expired ? "text-rose-600" : "text-ink dark:text-ink-dark"
              }`}
            >
              {expired ? "Time expired" : formatCountdown(remainingMs)}
            </p>
          </div>
        )}
      </div>

      {task.status === "open" && (
        <button className="btn-primary w-full" onClick={() => onAccept(task._id)}>
          Accept Task
        </button>
      )}

      {task.status === "in_progress" && (
        <div className="flex flex-col gap-3">
          <input
            className="input"
            placeholder="Paste hosted work link (GitHub, Drive, Vercel...)"
            value={link}
            onChange={(e) => setLink(e.target.value)}
            disabled={expired}
          />
          <button
            className="btn-primary"
            onClick={() => onSubmit(task._id, link)}
            disabled={!link || expired}
          >
            Submit Work
          </button>
          {expired && <p className="text-sm text-rose-500">Submission window expired.</p>}
        </div>
      )}

      {task.status === "submitted" && (
        <div className="flex flex-col gap-2">
          <p className="text-sm text-emerald-600 dark:text-emerald-400 font-semibold">
            Work submitted successfully.
          </p>
          {task.submissionLink && (
            <a
              href={task.submissionLink}
              target="_blank"
              rel="noreferrer"
              className="text-sm text-slate-700 dark:text-slate-300 underline"
            >
              {task.submissionLink}
            </a>
          )}
        </div>
      )}
    </div>
  );
}
