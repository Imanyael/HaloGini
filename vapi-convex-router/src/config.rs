use std::env;

#[derive(Debug, Clone)]
pub struct Config {
    pub convex_url: String,
    pub convex_api_key: String,
    pub port: u16,
    pub request_timeout: u64,
    pub log_level: String,
}

impl Config {
    pub fn from_env() -> anyhow::Result<Self> {
        let convex_url = env::var("CONVEX_URL")
            .map_err(|_| anyhow::anyhow!("CONVEX_URL environment variable is required"))?;

        let convex_api_key = env::var("CONVEX_API_KEY")
            .map_err(|_| anyhow::anyhow!("CONVEX_API_KEY environment variable is required"))?;

        let port = env::var("PORT")
            .unwrap_or_else(|_| "8002".to_string())
            .parse::<u16>()?;

        let request_timeout = env::var("REQUEST_TIMEOUT")
            .unwrap_or_else(|_| "5".to_string())
            .parse::<u64>()?;

        let log_level = env::var("LOG_LEVEL")
            .unwrap_or_else(|_| "info".to_string());

        Ok(Config {
            convex_url,
            convex_api_key,
            port,
            request_timeout,
            log_level,
        })
    }
}