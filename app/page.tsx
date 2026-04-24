"use client";

import { useState, useEffect } from "react";
import { CurrencyItem, getAlertStatus } from "./types";
import AddItemForm from "./components/AddItemForm";

export default function Dashboard() {
  const [items, setItems] = useState<CurrencyItem[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const saved = localStorage.getItem("due-date-items");
    if (saved) {
      try {
        setItems(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to load items", e);
      }
    }
  }, []);

  useEffect(() => {
    if (mounted) {
      localStorage.setItem("due-date-items", JSON.stringify(items));
    }
  }, [items, mounted]);

  const handleAdd = (item: CurrencyItem) => {
    setItems((prev) => [...prev, item]);
    setShowForm(false);
  };

  const handleDelete = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const getStatusColor = (label: string) => {
    switch (label) {
      case "red":
        return "border-red-500 bg-red-500/10";
      case "yellow":
        return "border-yellow-500 bg-yellow-500/10";
      default:
        return "border-green-500 bg-green-500/10";
    }
  };

  const getStatusText = (label: string) => {
    switch (label) {
      case "red":
        return "text-red-400";
      case "yellow":
        return "text-yellow-400";
      default:
        return "text-green-400";
    }
  };

  if (!mounted) {
    return (
      <div className="min-h-screen bg-aviation-dark flex items-center justify-center">
        <div className="text-aviation-accent text-xl">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-aviation-dark p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white mb-1">Due Date</h1>
            <p className="text-slate-400">Aviation Currency Tracker</p>
          </div>
          <button
            onClick={() => setShowForm(true)}
            className="bg-aviation-accent hover:bg-sky-400 text-white px-6 py-3 rounded-lg font-medium transition-colors flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add New
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {[
            {
              label: "Current",
              count: items.filter((item) => getAlertStatus(item.expirationDate).label === "green").length,
              color: "text-green-400",
            },
            {
              label: "Expiring Soon",
              count: items.filter((item) => getAlertStatus(item.expirationDate).label === "yellow").length,
              color: "text-yellow-400",
            },
            {
              label: "Expired / Critical",
              count: items.filter((item) => getAlertStatus(item.expirationDate).label === "red").length,
              color: "text-red-400",
            },
          ].map((stat) => (
            <div key={stat.label} className="bg-aviation-panel rounded-lg p-4 border border-slate-700">
              <div className={`text-3xl font-bold ${stat.color}`}>{stat.count}</div>
              <div className="text-slate-400 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Items Grid */}
        {items.length === 0 ? (
          <div className="bg-aviation-panel rounded-lg p-12 text-center border border-slate-700">
            <div className="text-6xl mb-4">✈️</div>
            <h3 className="text-xl font-semibold text-white mb-2">No items yet</h3>
            <p className="text-slate-400 mb-6">Add your first currency item to start tracking</p>
            <button
              onClick={() => setShowForm(true)}
              className="bg-aviation-accent hover:bg-sky-400 text-white px-6 py-3 rounded-lg font-medium transition-colors"
            >
              Add Your First Item
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {items.map((item) => {
              const status = getAlertStatus(item.expirationDate);
              return (
                <div
                  key={item.id}
                  className={`bg-aviation-panel rounded-lg p-5 border-2 ${getStatusColor(status.label)}`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <div className="text-sm text-slate-400 uppercase tracking-wider mb-1">
                        {item.type.replace("_", " ")}
                      </div>
                      <h3 className="text-lg font-semibold text-white">{item.name}</h3>
                    </div>
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="text-slate-500 hover:text-red-400 transition-colors"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>

                  <div className="mb-3">
                    <div className={`text-3xl font-bold ${getStatusText(status.label)}`}>
                      {status.days}
                    </div>
                    <div className="text-slate-400 text-sm">{status.days < 0 ? "days overdue" : "days remaining"}</div>
                  </div>

                  <div className="text-slate-500 text-sm">
                    Expires: {new Date(item.expirationDate).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </div>

                  {item.notes && (
                    <div className="mt-3 text-slate-400 text-sm border-t border-slate-700 pt-3">{item.notes}</div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Add Form Modal */}
      {showForm && <AddItemForm onAdd={handleAdd} onCancel={() => setShowForm(false)} />}
    </div>
  );
}
