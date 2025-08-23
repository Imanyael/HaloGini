import { mutation } from "./_generated/server";
import { query } from "./_generated/server";
import { v } from "convex/values";

export const addUser = mutation({
  args: { name: v.string(), email: v.string(), createdAt: v.number() },
  handler: async (ctx, args) => {
    await ctx.db.insert("users", args);
  },
});

export const getUsers = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("users").collect();
  },
});