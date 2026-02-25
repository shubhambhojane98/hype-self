import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  recommendations: defineTable({
    title: v.string(),
    genre: v.string(),
    link: v.string(),
    blurb: v.string(),
    authorId: v.string(),
    authorName: v.string(),
    isStaffPick: v.boolean(),
  }).index("by_genre", ["genre"]),
});
