"use client";
import { fetchJson } from "@/lib/api";
import { useEffect, useState } from 'react';

interface Page {
  id: number;
  title: string;
  content: string;
}

const Opportunities = () => {
  const [data, setData] = useState<Page | null>(null);

  useEffect(() => {
    const fetchPage = async () => {
      try {
        const pages = await fetchJson<Page[]>("/cms/pages");
        const page = pages.find((p) => p.title === 'Opportunities');
        setData(page || null);
      } catch (error) {
        console.error('Failed to load Opportunities page content:', error);
      }
    };

    fetchPage();
  }, []);

  if (!data) return <p>Loading...</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">{data.title}</h1>
      <p className="mt-4">{data.content}</p>
    </div>
  );
};

export default Opportunities;
