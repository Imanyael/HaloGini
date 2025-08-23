import { httpRouter } from "convex/server";
import { httpAction } from "./_generated/server";
import { api } from "./_generated/api";

const http = httpRouter();

http.route({
  path: "/api/store_user_state",
  method: "POST",
  handler: httpAction(async (ctx, request) => {
    try {
      const body = await request.json();
      
      if (!body.state || !body.call_id || !body.timestamp || !body.source || !body.request_id) {
        return new Response(
          JSON.stringify({
            success: false,
            error: "Missing required fields: state, call_id, timestamp, source, request_id",
          }),
          {
            status: 400,
            headers: { "Content-Type": "application/json" },
          }
        );
      }

      const result = await ctx.runMutation(api.callStates.storeCallState, {
        state: body.state,
        call_id: body.call_id,
        timestamp: body.timestamp,
        source: body.source,
        request_id: body.request_id,
      });

      return new Response(JSON.stringify(result), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    } catch (error) {
      console.error("Error storing call state:", error);
      return new Response(
        JSON.stringify({
          success: false,
          error: error instanceof Error ? error.message : "Unknown error",
        }),
        {
          status: 500,
          headers: { "Content-Type": "application/json" },
        }
      );
    }
  }),
});

http.route({
  path: "/api/get_user_states",
  method: "POST", 
  handler: httpAction(async (ctx, request) => {
    try {
      const body = await request.json();
      
      if (!body.call_id) {
        return new Response(
          JSON.stringify({
            success: false,
            error: "Missing required field: call_id",
          }),
          {
            status: 400,
            headers: { "Content-Type": "application/json" },
          }
        );
      }

      const result = await ctx.runQuery(api.callStates.getCallStates, {
        call_id: body.call_id,
      });

      return new Response(JSON.stringify(result), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    } catch (error) {
      console.error("Error querying call states:", error);
      return new Response(
        JSON.stringify({
          success: false,
          error: error instanceof Error ? error.message : "Unknown error",
        }),
        {
          status: 500,
          headers: { "Content-Type": "application/json" },
        }
      );
    }
  }),
});

export default http;