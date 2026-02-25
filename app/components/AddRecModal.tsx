"use client";

import { useState } from "react";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";

export default function AddRecModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [form, setForm] = useState({
    title: "",
    genre: "Action",
    link: "",
    blurb: "",
  });
  const createRec = useMutation(api.recommendations.create);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await createRec(form);
    setForm({ title: "", genre: "Action", link: "", blurb: "" });
    setIsOpen(false);
  };

  if (!isOpen)
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-8 right-8 bg-black text-white px-6 py-3 rounded-full font-bold shadow-2xl hover:scale-105 transition"
      >
        + Share Hype
      </button>
    );

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-2xl w-full max-w-md shadow-xl"
      >
        <h2 className="text-xl font-bold mb-4">Add a Recommendation</h2>

        <div className="space-y-4">
          <input
            placeholder="Title (e.g. Inception)"
            className="w-full p-2 border rounded"
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            required
          />
          <select
            className="w-full p-2 border rounded"
            onChange={(e) => setForm({ ...form, genre: e.target.value })}
          >
            <option>Action</option>
            <option>Horror</option>
            <option>Comedy</option>
            <option>Sci-Fi</option>
          </select>
          <input
            placeholder="Link (URL)"
            className="w-full p-2 border rounded"
            onChange={(e) => setForm({ ...form, link: e.target.value })}
            required
          />
          <textarea
            placeholder="Why is it hyped?"
            className="w-full p-2 border rounded h-24"
            onChange={(e) => setForm({ ...form, blurb: e.target.value })}
            required
          />
        </div>

        <div className="flex gap-2 mt-6">
          <button
            type="submit"
            className="flex-1 bg-black text-white py-2 rounded font-bold"
          >
            Post
          </button>
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="flex-1 border py-2 rounded"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
