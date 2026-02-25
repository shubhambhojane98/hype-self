import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

const isAdmin = async (ctx: any) => {
  const identity = await ctx.auth.getUserIdentity();
  return identity?.role === "admin";
};

export const getItems = query({
  handler: async (ctx) => {
    return await ctx.db.query("recommendations").order("desc").collect();
  },
});

export const create = mutation({
  args: {
    title: v.string(),
    genre: v.string(),
    link: v.string(),
    blurb: v.string(),
  },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) throw new Error("Must be logged in to share hype.");

    const authorName =
      identity.name || identity.givenName || identity.email || "Anonymous";

    return await ctx.db.insert("recommendations", {
      ...args,
      authorId: identity.subject,
      authorName: authorName,
      isStaffPick: false,
    });
  },
});

export const remove = mutation({
  args: { id: v.id("recommendations") },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) throw new Error("Unauthorized");

    const rec = await ctx.db.get(args.id);
    if (!rec) throw new Error("Recommendation not found");

    const userIsAdmin = await isAdmin(ctx);
    const userIsOwner = rec.authorId === identity.subject;

    if (userIsAdmin || userIsOwner) {
      await ctx.db.delete(args.id);
    } else {
      throw new Error("You do not have permission to delete this.");
    }
  },
});

export const toggleStaffPick = mutation({
  args: { id: v.id("recommendations") },
  handler: async (ctx, args) => {
    const userIsAdmin = await isAdmin(ctx);
    if (!userIsAdmin) throw new Error("Only admins can mark Staff Picks.");

    const rec = await ctx.db.get(args.id);
    if (!rec) throw new Error("Not found");

    await ctx.db.patch(args.id, {
      isStaffPick: !rec.isStaffPick,
    });
  },
});
