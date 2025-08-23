use crate::{
    convex::ConvexClient, AppState, ConvexPayload, ErrorResponse, HealthResponse, SuccessResponse,
    VapiPayload,
};
use axum::{
    extract::{Path, State},
    http::StatusCode,
    response::Json,
};
use chrono::Utc;
use std::sync::Arc;
use tracing::{error, info, warn};
use uuid::Uuid;

pub async fn health(State(state): State<Arc<AppState>>) -> Json<HealthResponse> {
    let uptime = state.start_time.elapsed();
    
    Json(HealthResponse {
        status: "healthy".to_string(),
        service: "vapi-convex-router".to_string(),
        timestamp: Utc::now(),
        version: env!("CARGO_PKG_VERSION").to_string(),
        uptime_ms: uptime.as_millis() as u64,
    })
}

pub async fn store_user_state(
    State(state): State<Arc<AppState>>,
    Json(payload): Json<VapiPayload>,
) -> Result<Json<SuccessResponse>, (StatusCode, Json<ErrorResponse>)> {
    let start_time = std::time::Instant::now();
    let request_id = Uuid::new_v4().to_string();

    info!(
        "Received VAPI payload: state={}, call_id={}, request_id={}",
        payload.state, payload.call_id, request_id
    );

    // Validate payload
    if payload.state.is_empty() || payload.call_id.is_empty() {
        warn!(
            "Invalid payload: empty state or call_id, request_id={}",
            request_id
        );
        return Err((
            StatusCode::BAD_REQUEST,
            Json(ErrorResponse {
                success: false,
                error: "State and call_id cannot be empty".to_string(),
                request_id: request_id.clone(),
            }),
        ));
    }

    // Validate state values
    if !matches!(payload.state.as_str(), "speaking" | "listening") {
        warn!(
            "Invalid state value: {}, request_id={}",
            payload.state, request_id
        );
        return Err((
            StatusCode::BAD_REQUEST,
            Json(ErrorResponse {
                success: false,
                error: "State must be 'speaking' or 'listening'".to_string(),
                request_id: request_id.clone(),
            }),
        ));
    }

    // Transform to Convex payload
    let convex_payload = ConvexPayload {
        state: payload.state.clone(),
        call_id: payload.call_id.clone(),
        timestamp: Utc::now(),
        source: "vapi".to_string(),
        request_id: request_id.clone(),
    };

    // Create Convex client and store data
    let convex_client = ConvexClient::new(
        state.client.clone(),
        state.config.convex_url.clone(),
        state.config.convex_api_key.clone(),
    );

    match convex_client.store_user_state(&convex_payload).await {
        Ok(convex_response) => {
            let latency = start_time.elapsed();
            info!(
                "Successfully processed: convex_id={:?}, latency={}ms, request_id={}",
                convex_response.id,
                latency.as_millis(),
                request_id
            );

            Ok(Json(SuccessResponse {
                success: true,
                convex_id: convex_response.id,
                message: "State stored successfully".to_string(),
                request_id,
                latency_ms: latency.as_millis() as u64,
            }))
        }
        Err(e) => {
            let latency = start_time.elapsed();
            error!(
                "Failed to store in Convex: {}, latency={}ms, request_id={}",
                e,
                latency.as_millis(),
                request_id
            );

            Err((
                StatusCode::INTERNAL_SERVER_ERROR,
                Json(ErrorResponse {
                    success: false,
                    error: format!("Failed to store data: {}", e),
                    request_id,
                }),
            ))
        }
    }
}

pub async fn get_user_states(
    State(state): State<Arc<AppState>>,
    Path(call_id): Path<String>,
) -> Result<Json<serde_json::Value>, (StatusCode, Json<ErrorResponse>)> {
    let request_id = Uuid::new_v4().to_string();

    info!("Querying states for call_id: {}, request_id: {}", call_id, request_id);

    if call_id.is_empty() {
        return Err((
            StatusCode::BAD_REQUEST,
            Json(ErrorResponse {
                success: false,
                error: "call_id cannot be empty".to_string(),
                request_id,
            }),
        ));
    }

    let convex_client = ConvexClient::new(
        state.client.clone(),
        state.config.convex_url.clone(),
        state.config.convex_api_key.clone(),
    );

    match convex_client.query_user_states(&call_id).await {
        Ok(response) => {
            info!("Successfully queried states for call_id: {}, request_id: {}", call_id, request_id);
            Ok(Json(response))
        }
        Err(e) => {
            error!("Failed to query states: {}, request_id: {}", e, request_id);
            Err((
                StatusCode::INTERNAL_SERVER_ERROR,
                Json(ErrorResponse {
                    success: false,
                    error: format!("Failed to query states: {}", e),
                    request_id,
                }),
            ))
        }
    }
}