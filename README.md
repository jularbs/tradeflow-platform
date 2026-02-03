# TradeFlow - Enterprise Trading & Portfolio Management Platform

A production-ready, microservices-based trading platform demonstrating enterprise-grade architecture and best practices for the finance industry.

## 🏗️ Architecture

- **Microservices Architecture** with NestJS
- **Event-Driven** with Kafka, SQS, SNS
- **CQRS & Event Sourcing** for audit trails
- **OAuth 2.0 / OIDC** authentication
- **Real-time** updates via WebSockets
- **Infrastructure as Code** with Terraform
- **CI/CD** with GitHub Actions
- **Observability** with OpenTelemetry, Prometheus, Grafana

## 🚀 Quick Start

### Prerequisites

- Node.js v20+
- Docker Desktop
- AWS CLI
- Terraform v1.5+

### Installation

```bash
# Clone repository
git clone https://github.com/jularbs/tradeflow-platform.git
cd tradeflow-platform

# Install dependencies
npm install

# Start local infrastructure
npm run docker:up

# Start all services (in development)
npm run dev
```

### Access Points

- **API Gateway**: http://localhost:3001
- **Kafka UI**: http://localhost:8080
- **Grafana**: http://localhost:3000
- **Prometheus**: http://localhost:9090

## 📦 Services

| Service              | Port | Description                      |
| -------------------- | ---- | -------------------------------- |
| API Gateway          | 3001 | Main entry point                 |
| User Service         | 3002 | Authentication & user management |
| Trading Service      | 3003 | Order management & execution     |
| Market Data Service  | 3004 | Real-time market data            |
| Portfolio Service    | 3005 | Portfolio management & analytics |
| Notification Service | 3006 | Multi-channel notifications      |
| Analytics Service    | 3007 | AI-powered insights              |
| Audit Service        | 3008 | Compliance & audit logs          |

## 🧪 Testing

```bash
# Run all tests
npm run test

# Run tests with coverage
npm run test:cov

# Lint code
npm run lint
```

## 📚 Documentation

- [Architecture Decision Records](./docs/adr/)
- [API Documentation](./docs/api/)
- [Deployment Guide](./docs/deployment/)

## 🔒 Security

- OAuth 2.0 / OIDC authentication
- JWT token validation
- Rate limiting
- HTTPS only in production
- Secrets management with AWS Secrets Manager

## 📈 Monitoring

- Prometheus metrics
- Grafana dashboards
- Distributed tracing with OpenTelemetry
- Error tracking with Sentry

## 🛠️ Tech Stack

**Backend**: NestJS, TypeScript, TypeORM
**Messaging**: Kafka, SQS, SNS
**Databases**: PostgreSQL, Redis, DynamoDB, Elasticsearch
**Infrastructure**: AWS, Terraform, Docker, Kubernetes
**Observability**: OpenTelemetry, Prometheus, Grafana
**CI/CD**: GitHub Actions

## 📝 License

MIT

## 👤 Author

Ralph Stephen Jularbal - [GitHub](https://github.com/jularbs) - [LinkedIn](https://www.linkedin.com/in/ralph-jularbal/)

```

```
