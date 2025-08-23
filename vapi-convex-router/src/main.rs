use axum::{
    extract::Path,
    http::{HeaderMap, Method, StatusCode},
    response::Json,
    routing::{get, post},
    Router,
};
use chrono::{DateTime, Utc};
use serde::{Deserialize, Serialize};
use std::{collections::HashMap, env, time::Duration};
use tower::ServiceBuilder;
use tower_http::{cors::CorsLayer, trace::TraceLayer};
use tracing::{error, info, warn};
use uuid::Uuid;

mod config;
mod convex;
mod handlers;

use config::Config;

#[derive(Debug, Clone, Deserialize)]
pub struct VapiPayload {
    pub state: String,
    pub call_id: String,
}

#[derive(Debug, Clone, Serialize)]
pub struct ConvexPayload {
    pub state: String,
    pub call_id: String,
    pub timestamp: DateTime<Utc>,
    pub source: String,
    pub request_id: String,
}

#[derive(Debug, Deserialize)]
pub struct ConvexResponse {
    pub success: bool,
    pub id: Option<String>,
    pub error: Option<String>,
}

#[derive(Debug, Serialize)]
pub struct HealthResponse {
    pub status: String,
    pub service: String,
    pub timestamp: DateTime<Utc>,
    pub version: String,
    pub uptime_ms: u64,
}

#[derive(Debug, Serialize)]
pub struct SuccessResponse {
    pub success: bool,
    pub convex_id: Option<String>,
    pub message: String,
    pub request_id: String,
    pub latency_ms: u64,
}

#[derive(Debug, Serialize)]
pub struct ErrorResponse {
    pub success: bool,
    pub error: String,
    pub request_id: String,
}

pub struct AppState {
    pub client: reqwest::Client,
    pub config: Config,
    pub start_time: std::time::Instant,
}

#[tokio::main]
async fn main() -> anyhow::Result<()> {
    // Initialize tracing
    tracing_subscriber::fmt()
        .with_env_filter(
            tracing_subscriber::EnvFilter::try_from_default_env()
                .unwrap_or_else(|_| "vapi_convex_router=info".into()),
        )
        .init();

    // Load configuration
    dotenvy::dotenv().ok();
    let config = Config::from_env()?;

    info!("Starting VAPI-Convex Router v{}", env!("CARGO_PKG_VERSION"));
    info!("Convex URL: {}", config.convex_url);
    info!("Listening on port: {}", config.port);

    // Create HTTP client optimized for low latency
    let client = reqwest::Client::builder()
        .timeout(Duration::from_secs(config.request_timeout))
        .pool_max_idle_per_host(10)
        .pool_idle_timeout(Duration::from_secs(30))
        .tcp_keepalive(Duration::from_secs(60))
        .http2_adaptive_window(true)
        .http2_keep_alive_interval(Duration::from_secs(30))
        .build()?;

    let state = AppState {
        client,
        config: config.clone(),
        start_time: std::time::Instant::now(),
    };

    // Build router
    let app = Router::new()
        .route("/health", get(handlers::health))
        .route("/user_state", post(handlers::store_user_state))
        .route("/states/:call_id", get(handlers::get_user_states))
        .layer(
            ServiceBuilder::new()
                .layer(TraceLayer::new_for_http())
                .layer(
                    CorsLayer::new()
                        .allow_origin(tower_http::cors::Any)
                        .allow_methods([Method::GET, Method::POST, Method::OPTIONS])
                        .allow_headers(tower_http::cors::Any),
                ),
        )
        .with_state(std::sync::Arc::new(state));

    let addr = format!("0.0.0.0:{}", config.port);
    let listener = tokio::net::TcpListener::bind(&addr).await?;

    info!("Server listening on {}", addr);
    info!("Health check: http://localhost:{}/health", config.port);

    axum::serve(listener, app).await?;

    Ok(())
}
