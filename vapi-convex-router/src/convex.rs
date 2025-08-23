use crate::{ConvexPayload, ConvexResponse};
use anyhow::Result;
use reqwest::Client;
use tracing::{debug, error, info};

pub struct ConvexClient {
    client: Client,
    base_url: String,
    api_key: String,
}

impl ConvexClient {
    pub fn new(client: Client, base_url: String, api_key: String) -> Self {
        Self {
            client,
            base_url,
            api_key,
        }
    }

    pub async fn store_user_state(&self, payload: &ConvexPayload) -> Result<ConvexResponse> {
        let url = format!("{}/api/store_user_state", self.base_url);
        
        debug!("Sending payload to Convex: {:?}", payload);
        
        let response = self
            .client
            .post(&url)
            .header("Content-Type", "application/json")
            .header("Authorization", format!("Bearer {}", self.api_key))
            .json(payload)
            .send()
            .await?;

        let status = response.status();
        let response_text = response.text().await?;

        debug!("Convex response: status={}, body={}", status, response_text);

        if status.is_success() {
            match serde_json::from_str::<ConvexResponse>(&response_text) {
                Ok(convex_response) => {
                    info!(
                        "Successfully stored in Convex: id={:?}, request_id={}",
                        convex_response.id, payload.request_id
                    );
                    Ok(convex_response)
                }
                Err(e) => {
                    error!("Failed to parse Convex response: {}", e);
                    // Return a successful response even if parsing fails
                    Ok(ConvexResponse {
                        success: true,
                        id: Some("unknown".to_string()),
                        error: None,
                    })
                }
            }
        } else {
            error!(
                "Convex API error: status={}, body={}, request_id={}",
                status, response_text, payload.request_id
            );

            // Try to parse error response
            let error_msg = match serde_json::from_str::<ConvexResponse>(&response_text) {
                Ok(err_response) => err_response.error.unwrap_or_else(|| response_text.clone()),
                Err(_) => response_text,
            };

            Err(anyhow::anyhow!("Convex error {}: {}", status, error_msg))
        }
    }

    pub async fn query_user_states(&self, call_id: &str) -> Result<serde_json::Value> {
        let url = format!("{}/api/get_user_states", self.base_url);
        
        let query_payload = serde_json::json!({
            "call_id": call_id
        });

        debug!("Querying user states for call_id: {}", call_id);
        
        let response = self
            .client
            .post(&url)
            .header("Content-Type", "application/json")
            .header("Authorization", format!("Bearer {}", self.api_key))
            .json(&query_payload)
            .send()
            .await?;

        let status = response.status();
        let response_text = response.text().await?;

        if status.is_success() {
            match serde_json::from_str(&response_text) {
                Ok(json_response) => {
                    debug!("Query successful for call_id: {}", call_id);
                    Ok(json_response)
                }
                Err(e) => {
                    error!("Failed to parse query response: {}", e);
                    Err(anyhow::anyhow!("Failed to parse response: {}", e))
                }
            }
        } else {
            error!("Query failed: status={}, body={}", status, response_text);
            Err(anyhow::anyhow!("Query failed: {}", status))
        }
    }
}