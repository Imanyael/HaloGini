export async function createTavusConversation({
  replica_id,
  persona_id,
  conversation_name,
  audio_only = false,
  callback_url,
  conversational_context,
  custom_greeting,
  memory_stores,
  document_ids,
  document_retrieval_strategy = "balanced",
  document_tags,
  properties,
}: {
  replica_id: string;
  persona_id: string;
  conversation_name: string;
  audio_only?: boolean;
  callback_url?: string;
  conversational_context?: string;
  custom_greeting?: string;
  memory_stores?: string[];
  document_ids?: string[];
  document_retrieval_strategy?: "speed" | "quality" | "balanced";
  document_tags?: string[];
  properties?: Record<string, any>;
}) {
  // Prefer the correct env var name; support legacy misspelling for backward compatibility
  const apiKey = process.env.TAVUS_API_KEY || process.env.TARVUS_API_KEY;
  if (!apiKey) throw new Error("TAVUS_API_KEY not set in environment");

  const response = await fetch("https://tavusapi.com/v2/conversations", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": apiKey,
    },
    body: JSON.stringify({
      replica_id,
      persona_id,
      conversation_name,
      audio_only,
      callback_url,
      conversational_context,
      custom_greeting,
      memory_stores,
      document_ids,
      document_retrieval_strategy,
      document_tags,
      properties,
    }),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Tavus API error: ${error}`);
  }

  return response.json();
}
