# VAPI-Convex Router (Rust)

Ultra-low latency HTTP router written in Rust that receives JSON payloads from VAPI and forwards them to Convex database in real-time.

## ⚡ Performance Features

- **Sub-millisecond routing**: Async Rust with Tokio runtime
- **HTTP/2 support**: With adaptive window scaling for optimal throughput
- **Connection pooling**: Reuses connections to Convex for minimal latency
- **TCP keep-alive**: Maintains persistent connections
- **Zero-copy JSON**: Efficient serialization/deserialization
- **Request tracing**: Per-request latency monitoring

## 🚀 Quick Start

1. **Install Rust** (if not already installed):
   ```bash
   curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
   ```

2. **Setup project**:
   ```bash
   cd vapi-convex-router
   cp .env.example .env
   # Edit .env with your Convex credentials
   ```

3. **Run development server**:
   ```bash
   cargo run
   ```

4. **Build optimized binary**:
   ```bash
   cargo build --release
   ./target/release/vapi-convex-router
   ```

## 🔧 Configuration

Environment variables:

| Variable | Default | Description |
|----------|---------|-------------|
| `CONVEX_URL` | *required* | Your Convex deployment URL |
| `CONVEX_API_KEY` | *required* | Convex API key |
| `PORT` | `8002` | Server listen port |
| `REQUEST_TIMEOUT` | `5` | HTTP timeout in seconds |
| `LOG_LEVEL` | `info` | Log level (trace, debug, info, warn, error) |

## 📡 API Endpoints

### POST /user_state
Receives VAPI state updates and forwards to Convex.

**Request:**
```json
{
  "state": "speaking|listening", 
  "call_id": "unique-call-identifier"
}
```

**Response:**
```json
{
  "success": true,
  "convex_id": "k17f8n2m1h6g5q9",
  "message": "State stored successfully",
  "request_id": "550e8400-e29b-41d4-a716-446655440000",
  "latency_ms": 23
}
```

### GET /health
Health check with uptime metrics.

**Response:**
```json
{
  "status": "healthy",
  "service": "vapi-convex-router", 
  "timestamp": "2024-01-15T10:30:00Z",
  "version": "0.1.0",
  "uptime_ms": 1234567
}
```

### GET /states/:call_id
Query stored states for a specific call.

**Response:**
```json
[
  {
    "state": "listening",
    "callId": "abc123",
    "timestamp": "2024-01-15T10:30:00Z",
    "source": "vapi"
  }
]
```

## 🔗 Integration

**Update `vapi_monitor.py`:**
```python
LOCAL_SERVER = "http://localhost:8002"
```

The existing `/user_state` endpoint works without code changes.

## ⚡ Performance Optimizations

This Rust implementation includes several optimizations for real-time performance:

**HTTP Client Optimizations:**
- Connection pooling (10 idle connections per host)
- HTTP/2 with adaptive window scaling  
- TCP keep-alive (60s intervals)
- Request timeout optimization (5s default)

**Runtime Optimizations:**
- Tokio async runtime with work-stealing scheduler
- Zero-allocation JSON parsing where possible
- Efficient error handling with `anyhow`
- Request-scoped tracing for debugging

**Build Optimizations:**
- Link-time optimization (LTO) enabled
- Single codegen unit for maximum optimization
- Panic abort for smaller binary size

## 📊 Monitoring

**Structured logging** with per-request tracing:
```
INFO vapi_convex_router: Received VAPI payload: state=speaking, call_id=abc123, request_id=550e8400...
INFO vapi_convex_router: Successfully processed: convex_id=k17f8n2m1h6g5q9, latency=23ms, request_id=550e8400...
```

**Latency tracking** in all responses for performance monitoring.

**Health endpoint** provides uptime and version information.

## 🛠 Development

**Run with debug logging:**
```bash
RUST_LOG=debug cargo run
```

**Run tests:**
```bash
cargo test
```

**Format code:**
```bash
cargo fmt
```

**Lint:**
```bash
cargo clippy
```

## 🐳 Docker (Optional)

```dockerfile
FROM rust:1.75-slim as builder
WORKDIR /app
COPY . .
RUN cargo build --release

FROM debian:bookworm-slim
RUN apt-get update && apt-get install -y ca-certificates && rm -rf /var/lib/apt/lists/*
COPY --from=builder /app/target/release/vapi-convex-router /usr/local/bin/
EXPOSE 8002
CMD ["vapi-convex-router"]
```

## 🚀 Production Deployment

**Environment setup:**
```bash
export LOG_LEVEL=warn
export REQUEST_TIMEOUT=3
```

**Run optimized binary:**
```bash
cargo build --release
./target/release/vapi-convex-router
```

The Rust implementation provides significantly lower latency compared to Go, with typical request processing under 1ms plus network round-trip time to Convex.