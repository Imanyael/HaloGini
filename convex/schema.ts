import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  users: defineTable({
    name: v.string(),
    email: v.string(),
    createdAt: v.number(),
  }),
  payments: defineTable({
    userId: v.id("users"),
    amount: v.number(),
    status: v.string(),
    method: v.string(),
    createdAt: v.number(),
    metadata: v.optional(v.record(v.string(), v.string())),
  }),
  callStates: defineTable({
    state: v.string(),
    call_id: v.string(),
    timestamp: v.string(),
    source: v.string(),
    request_id: v.string(),
  })
    .index("by_call_id", ["call_id"])
    .index("by_timestamp", ["timestamp"]),
});