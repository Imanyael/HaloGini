import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

export const storeCallState = mutation({
  args: {
    state: v.string(),
    call_id: v.string(), 
    timestamp: v.string(),
    source: v.string(),
    request_id: v.string(),
  },
  handler: async (ctx, args) => {
    if (!["speaking", "listening"].includes(args.state)) {
      throw new Error("State must be 'speaking' or 'listening'");
    }

    const id = await ctx.db.insert("callStates", {
      state: args.state,
      call_id: args.call_id,
      timestamp: args.timestamp,
      source: args.source,
      request_id: args.request_id,
    });

    return {
      success: true,
      id: id,
      error: null,
    };
  },
});

export const getCallStates = query({
  args: {
    call_id: v.string(),
  },
  handler: async (ctx, args) => {
    const states = await ctx.db
      .query("callStates")
      .withIndex("by_call_id", (q) => q.eq("call_id", args.call_id))
      .order("desc")
      .collect();

    return {
      success: true,
      states: states,
      count: states.length,
    };
  },
});