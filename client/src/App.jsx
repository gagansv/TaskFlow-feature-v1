import React, { useEffect, useState } from "react";
import TaskCard from "./components/TaskCard.jsx";
import LogoLoop from "./components/LogoLoop.jsx";
import OrbBackground from "./components/OrbBackground.jsx";
import ThemeToggle from "./components/ThemeToggle.jsx";
import SearchBar from "./components/SearchBar.jsx";
import FilterButtons from "./components/FilterButtons.jsx";
import SortDropdown from "./components/SortDropdown.jsx";
import api from "./lib/api.js";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [filteredTasks, setFilteredTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState("all");
  const [sortBy, setSortBy] = useState("createdAt_desc");

  const loadTasks = async () => {
    try {
      setLoading(true);
      const { data } = await api.get("/tasks");
      setTasks(data);
    } catch (err) {
      setError("Unable to load tasks. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  useEffect(() => {
    let filtered = tasks;

    if (filter !== "all") {
      filtered = filtered.filter((task) => task.status === filter);
    }

    if (searchTerm) {
      filtered = filtered.filter((task) =>
        task.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (sortBy) {
      const [field, direction] = sortBy.split("_");
      const dir = direction === "asc" ? 1 : -1;
      filtered = [...filtered].sort((a, b) => {
        if (field === "title") {
          return a.title.localeCompare(b.title) * dir;
        }
        const aVal = new Date(a[field]).getTime();
        const bVal = new Date(b[field]).getTime();
        return (aVal - bVal) * dir;
      });
    }

    setFilteredTasks(filtered);
  }, [tasks, filter, searchTerm, sortBy]);

  const handleAccept = async (id) => {
    try {
      await api.post(`/tasks/accept/${id}`);
      await loadTasks();
    } catch (err) {
      setError("Failed to accept task.");
    }
  };

  const handleSubmit = async (id, submissionLink) => {
    try {
      await api.post(`/tasks/submit/${id}`, { submissionLink });
      await loadTasks();
    } catch (err) {
      setError("Failed to submit work.");
    }
  };

  return (
    <div className="min-h-screen relative">
      <OrbBackground />
      <ThemeToggle />
      <header className="max-w-6xl mx-auto px-6 pt-10 pb-6 relative z-10">
        <div className="flex flex-col items-center gap-4">
          <LogoLoop />
          <div className="flex flex-col gap-2 text-center">
            <p className="text-sm uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">TaskFlow</p>
            <h1 className="font-display text-3xl md:text-4xl font-semibold text-ink dark:text-ink-dark">
              Task Acceptance Flow UI
            </h1>
            <p className="text-mute dark:text-mute-dark max-w-2xl">
              Clear, focused workflow for accepting freelance tasks and submitting deliverables.
            </p>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 pb-12 relative z-10">
        {error && (
          <div className="mb-6 rounded-xl border border-rose-100 dark:border-rose-900 bg-rose-50 dark:bg-rose-950 px-4 py-3 text-sm text-rose-700 dark:text-rose-400">
            {error}
          </div>
        )}

        {!loading && tasks.length > 0 && (
          <>
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
              <SortDropdown sortBy={sortBy} onSortChange={setSortBy} />
            </div>
            <FilterButtons filter={filter} onFilterChange={setFilter} />
          </>
        )}

        {loading && (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <div key={item} className="card dark:card-dark p-6 md:p-7 animate-pulse shadow-card dark:shadow-card-dark">
                <div className="h-5 w-2/3 bg-slate-200 dark:bg-slate-700 rounded" />
                <div className="h-4 w-1/2 bg-slate-200 dark:bg-slate-700 rounded mt-4" />
                <div className="h-16 bg-slate-200 dark:bg-slate-700 rounded mt-6" />
              </div>
            ))}
          </div>
        )}

        {!loading && tasks.length === 0 && (
          <div className="card dark:card-dark p-10 text-center text-slate-600 dark:text-slate-400 shadow-card dark:shadow-card-dark">
            No tasks available right now.
          </div>
        )}

        {!loading && filteredTasks.length === 0 && searchTerm && (
          <div className="card dark:card-dark p-10 text-center text-slate-600 dark:text-slate-400 shadow-card dark:shadow-card-dark">
            No tasks match your search.
          </div>
        )}

        {!loading && filteredTasks.length > 0 && (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredTasks.map((task) => (
              <TaskCard key={task._id} task={task} onAccept={handleAccept} onSubmit={handleSubmit} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
