"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { API_BASE_URL, fetchJson } from "@/lib/api";

interface Page {
  id: number;
  title: string;
  content: string;
}

export default function AdminPage() {
  const [pages, setPages] = useState<Page[]>([]);
  const [savingId, setSavingId] = useState<number | null>(null);
  const [message, setMessage] = useState("");
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("ugac_token");
    if (!token) {
      router.push("/login");
      return;
    }
    fetchJson<Page[]>("/cms/pages")
      .then((data: Page[]) => setPages(data));
  }, [router]);

  const savePage = async (page: Page) => {
    const token = localStorage.getItem("ugac_token");
    if (!token) {
      router.push("/login");
      return;
    }
    setSavingId(page.id);
    setMessage("");
    const response = await fetch(`${API_BASE_URL}/cms/pages/${page.id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(page),
    });
    setSavingId(null);
    if (!response.ok) {
      setMessage("Save failed. Please login again.");
      if (response.status === 401) {
        localStorage.removeItem("ugac_token");
        router.push("/login");
      }
      return;
    }
    setMessage("Content updated successfully.");
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-slate-900">Content Admin</h1>
        <button
          className="rounded-md border border-slate-300 px-3 py-2 text-sm"
          onClick={() => {
            localStorage.removeItem("ugac_token");
            router.push("/login");
          }}
        >
          Logout
        </button>
      </div>
      {message ? <p className="text-sm text-slate-700">{message}</p> : null}
      {pages.map((page) => (
        <section key={page.id} className="rounded-lg border border-slate-200 bg-white p-4">
          <h2 className="text-lg font-medium text-slate-900">{page.title}</h2>
          <textarea
            className="mt-3 h-40 w-full rounded-md border border-slate-300 p-3 text-sm"
            value={page.content}
            onChange={(e) =>
              setPages((prev) =>
                prev.map((p) => (p.id === page.id ? { ...p, content: e.target.value } : p)),
              )
            }
          />
          <button
            className="mt-3 rounded-md bg-blue-700 px-4 py-2 text-sm text-white hover:bg-blue-800 disabled:opacity-60"
            onClick={() => savePage(page)}
            disabled={savingId === page.id}
          >
            {savingId === page.id ? "Saving..." : "Save"}
          </button>
        </section>
      ))}
    </div>
  );
}
