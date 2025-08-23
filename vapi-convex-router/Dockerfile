# Multi-stage build for minimal production image
FROM rust:1.75-slim as builder

WORKDIR /app

# Copy manifests
COPY Cargo.toml Cargo.lock ./

# Create a dummy main.rs to build dependencies
RUN mkdir src && echo "fn main() {}" > src/main.rs

# Build dependencies (this layer will be cached)
RUN cargo build --release && rm src/main.rs

# Copy source code
COPY src/ src/

# Build application
RUN cargo build --release

# Runtime image
FROM debian:bookworm-slim

# Install CA certificates for HTTPS requests
RUN apt-get update && \
    apt-get install -y ca-certificates && \
    rm -rf /var/lib/apt/lists/*

# Copy the binary
COPY --from=builder /app/target/release/vapi-convex-router /usr/local/bin/

# Expose port
EXPOSE 8002

# Create non-root user
RUN useradd -r -s /bin/false vapi-router
USER vapi-router

# Run the binary
CMD ["vapi-convex-router"]