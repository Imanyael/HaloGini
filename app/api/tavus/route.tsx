import { NextRequest, NextResponse } from "next/server";
import { createTavusConversation } from "../../../utils/tavus";

export async function POST(req: NextRequest) {
	try {
		const body = await req.json();
		const {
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
		} = body;

		const data = await createTavusConversation({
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
		});
		return NextResponse.json(data);
	} catch (err: any) {
		return NextResponse.json({ error: err.message }, { status: 500 });
	}
}
