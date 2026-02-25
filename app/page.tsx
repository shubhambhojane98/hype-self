"use client";

import { useState } from "react";
import { useQuery, useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { SignInButton, UserButton, useUser } from "@clerk/nextjs";
import AddRecModal from "@/app/components/AddRecModal";

export default function Home() {
  const { isSignedIn, user } = useUser();
  const [selectedGenre, setSelectedGenre] = useState("All");

  const recommendations = useQuery(api.recommendations.getItems);

  const removeRec = useMutation(api.recommendations.remove);
  const toggleStaff = useMutation(api.recommendations.toggleStaffPick);

  const isAdmin = user?.publicMetadata?.role === "admin";

  const genres = ["All", "Action", "Horror", "Comedy", "Sci-Fi", "Drama"];

  const filteredRecs =
    selectedGenre === "All"
      ? recommendations
      : recommendations?.filter((r) => r.genre === selectedGenre);

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* 💎 Sticky Navigation Header */}
      <nav className="sticky top-0 z-40 w-full bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-3xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-black rounded-xl flex items-center justify-center">
              <span className="text-white font-black text-xl">H</span>
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-black leading-none">
                HypeShelf
              </h1>
              <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest mt-1">
                Friend Recommendations
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {isSignedIn ? (
              <div className="flex items-center gap-3 bg-slate-100 pl-3 py-1 pr-1 rounded-full border border-slate-200">
                <span className="text-xs font-bold text-slate-600">
                  Hi, {user?.firstName || "User"}
                </span>
                <UserButton afterSignOutUrl="/" />
              </div>
            ) : (
              <SignInButton mode="modal">
                <button className="bg-black text-white px-5 py-2 rounded-full text-sm font-bold hover:bg-slate-800 transition">
                  Sign In
                </button>
              </SignInButton>
            )}
          </div>
        </div>
      </nav>

      <div className="p-8 max-w-3xl mx-auto">
        {/* 🎨 Refined Tagline */}
        <div className="mb-10 text-center sm:text-left">
          <h2 className="text-4xl font-black text-slate-900 mb-2">
            The Stuff You Love.
          </h2>
          <p className="text-slate-500 font-medium">
            Shared by friends, curated for you.
          </p>
        </div>

        <div className="flex gap-2 mb-10 overflow-x-auto pb-4 scrollbar-hide">
          {genres.map((g) => (
            <button
              key={g}
              onClick={() => setSelectedGenre(g)}
              className={`px-5 py-2 rounded-xl text-xs font-bold transition-all duration-200 border whitespace-nowrap shadow-sm ${
                selectedGenre === g
                  ? "bg-black text-white border-black scale-105"
                  : "bg-white text-slate-500 border-slate-200 hover:border-slate-400 hover:text-slate-900"
              }`}
            >
              {g.toUpperCase()}
            </button>
          ))}
        </div>

        <div className="space-y-6">
          {!filteredRecs ? (
            <div className="text-center py-20 text-slate-400 animate-pulse">
              Loading the hype...
            </div>
          ) : filteredRecs.length === 0 ? (
            <div className="text-center py-20 text-slate-400 border-2 border-dashed border-slate-200 rounded-3xl">
              No recommendations in this category yet.
            </div>
          ) : (
            filteredRecs.map((item) => (
              <div
                key={item._id}
                className={`relative group p-6 border rounded-3xl bg-white shadow-sm transition-all hover:shadow-xl hover:-translate-y-1 ${
                  item.isStaffPick
                    ? "border-yellow-400 ring-2 ring-yellow-400/20"
                    : "border-slate-100"
                }`}
              >
                {item.isStaffPick && (
                  <span className="absolute -top-3 left-6 bg-yellow-400 text-yellow-950 text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest shadow-sm">
                    ✨ Staff Pick
                  </span>
                )}

                <div className="flex justify-between items-start">
                  <div>
                    <h2 className="font-black text-2xl text-slate-900 leading-tight">
                      {item.title}
                    </h2>
                    <span className="inline-block mt-1 text-[10px] font-black text-white bg-slate-400 px-2 py-0.5 rounded uppercase tracking-widest">
                      {item.genre}
                    </span>
                  </div>

                  {/* 🛠️ Admin/Owner Actions */}
                  <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    {(isAdmin || user?.id === item.authorId) && (
                      <button
                        onClick={() => removeRec({ id: item._id })}
                        className="text-[10px] font-black uppercase tracking-tighter text-red-500 hover:bg-red-50 px-2 py-1 rounded-lg border border-red-100 transition"
                      >
                        Delete
                      </button>
                    )}
                    {isAdmin && (
                      <button
                        onClick={() => toggleStaff({ id: item._id })}
                        className="text-[10px] font-black uppercase tracking-tighter text-yellow-600 hover:bg-yellow-50 px-2 py-1 rounded-lg border border-yellow-100 transition"
                      >
                        {item.isStaffPick ? "Remove Star" : "Staff Pick"}
                      </button>
                    )}
                  </div>
                </div>

                <p className="text-slate-600 mt-4 mb-6 text-lg font-medium leading-relaxed italic">
                  "{item.blurb}"
                </p>

                <div className="flex justify-between items-center pt-5 border-t border-slate-100">
                  <a
                    href={item.link}
                    target="_blank"
                    className="group/link text-blue-600 font-black text-sm flex items-center gap-1 transition-colors hover:text-blue-800"
                  >
                    VIEW LINK
                    <span className="group-hover/link:translate-x-1 transition-transform">
                      →
                    </span>
                  </a>
                  <div className="text-right">
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest leading-none">
                      Shared By
                    </p>
                    <span className="text-xs text-slate-900 font-black tracking-tight uppercase">
                      {item.authorName}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {isSignedIn && <AddRecModal />}
    </div>
  );
}
