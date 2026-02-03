#!/usr/bin/env bash
set -euo pipefail

psql -v ON_ERROR_STOP=1 \
  --username "$POSTGRES_USER" \
  --dbname "$POSTGRES_DB" \
  --set=user_service_password="$TF_USER_SERVICE_PASSWORD" \
  --set=trading_service_password="$TF_TRADING_SERVICE_PASSWORD" \
  --set=portfolio_service_password="$TF_PORTFOLIO_SERVICE_PASSWORD" \
  --set=audit_service_password="$TF_AUDIT_SERVICE_PASSWORD" <<'EOSQL'
CREATE DATABASE tradeflow_user;
CREATE DATABASE tradeflow_trading;
CREATE DATABASE tradeflow_portfolio;
CREATE DATABASE tradeflow_audit;

CREATE USER user_service WITH PASSWORD :'user_service_password';
CREATE USER trading_service WITH PASSWORD :'trading_service_password';
CREATE USER portfolio_service WITH PASSWORD :'portfolio_service_password';
CREATE USER audit_service WITH PASSWORD :'audit_service_password';

GRANT ALL PRIVILEGES ON DATABASE tradeflow_user TO user_service;
GRANT ALL PRIVILEGES ON DATABASE tradeflow_trading TO trading_service;
GRANT ALL PRIVILEGES ON DATABASE tradeflow_portfolio TO portfolio_service;
GRANT ALL PRIVILEGES ON DATABASE tradeflow_audit TO audit_service;

\c tradeflow_user;
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

\c tradeflow_trading;
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

\c tradeflow_portfolio;
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

\c tradeflow_audit;
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";
EOSQL
