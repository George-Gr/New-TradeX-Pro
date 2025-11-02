# TradeX Pro - Multi-Asset CFD Paper Trading Platform

## Overview

TradeX Pro is an IC Markets-inspired paper trading platform that allows users to practice trading CFDs (Contracts for Difference) across multiple asset classes including Forex, Stocks, Indices, Commodities, and Crypto using virtual funds with zero financial risk.

**Current Status:** Fully configured and running in Replit environment

**Last Updated:** November 2, 2025

## Tech Stack

- **Frontend Framework:** React 18 + Vite + TypeScript
- **UI Libraries:** Mantine 7 (dark theme) + Tailwind CSS
- **State Management:** Zustand
- **Charts:** TradingView Lightweight Charts
- **Backend Services:** Supabase (Auth, PostgreSQL, Storage, Realtime)
- **Market Data:** Twelve Data API (WebSocket + REST)
- **Deployment:** Replit Autoscale

## Project Architecture

### Frontend Structure
```
src/
├── components/       # React components
│   ├── charts/      # TradingView chart components
│   ├── common/      # Reusable UI components
│   ├── layout/      # Layout and routing components
│   ├── navigation/  # Navigation components
│   └── trading/     # Trading-specific components
├── config/          # App configuration and constants
├── hooks/           # Custom React hooks
├── pages/           # Page components
│   ├── platforms/   # Trading platform pages (MT4, MT5, cTrader)
│   └── trading/     # Asset-specific trading pages
├── services/        # External service integrations
├── store/           # Zustand state management stores
├── types/           # TypeScript type definitions
└── utils/           # Utility functions
```

### Key Features

**Trading:**
- Multi-asset support (17 symbols across 5 asset classes)
- Real-time market data via Twelve Data API
- Flexible leverage (1:1 to 1:500)
- Order types: Market, Limit, Stop
- Risk management with Stop Loss and Take Profit
- Realistic slippage simulation

**Platform:**
- Professional dark-themed IC Markets-inspired UI
- Interactive TradingView charts with multiple timeframes
- Real-time P&L tracking
- Margin management with warnings and stop-out protection
- Virtual funds provided by admins

**User Management:**
- Multi-step registration with KYC
- Document upload for identity and address verification
- Admin panel for KYC review and balance management

## Environment Variables

The following environment variables are configured in Replit Secrets:

- `VITE_SUPABASE_URL` - Supabase project URL
- `VITE_SUPABASE_ANON_KEY` - Supabase anonymous/public key
- `VITE_TWELVE_DATA_API_KEY` - Twelve Data API key for market data

## Replit Configuration

### Development Workflow
- **Command:** `npm run dev`
- **Port:** 5000 (configured for Replit proxy)
- **Host:** 0.0.0.0 (allows external connections)
- **HMR:** Configured for WebSocket secure connection

### Deployment Configuration
- **Type:** Autoscale (stateless web application)
- **Build:** `npm run build`
- **Run:** `npx vite preview --host 0.0.0.0 --port 5000`

## Available Trading Symbols

### Forex (5)
EURUSD, GBPUSD, USDJPY, AUDUSD, USDTRY

### Stocks (5)
AAPL, TSLA, MSFT, GOOGL, AMZN

### Indices (3)
SPX (S&P 500), NASDAQ, DAX

### Commodities (3)
XAUUSD (Gold), XAGUSD (Silver), USOIL (WTI Crude)

### Crypto (2)
BTCUSD, ETHUSD

## Leverage by Asset Class

| Asset Class | Max Leverage |
|-------------|--------------|
| Forex (major) | 1:500 |
| Forex (exotic) | 1:200 |
| Stocks | 1:20 |
| Indices | 1:100 |
| Commodities | 1:200 |
| Crypto | 1:10 |

## Margin Management

- **Margin Call:** Warning at 100% margin level
- **Stop-Out:** Automatic position closure at 50% margin level

## Database Setup

The application uses Supabase PostgreSQL database. Migration files are located in `supabase/migrations/`:
1. `001_initial_schema.sql` - Initial database schema
2. `002_rls_policies.sql` - Row Level Security policies
3. `003_storage_setup.sql` - Storage configuration
4. `004_additional_constraints.sql` - Additional constraints

To run migrations, execute these SQL files in the Supabase dashboard SQL Editor.

## Known Issues

### TypeScript - Fixed ✅
All 48 production TypeScript errors have been fixed as of November 2, 2025:
- ✅ Added missing type exports in `src/types/market.ts`
- ✅ Fixed type errors in market data service and store
- ✅ Removed unused imports across components
- ✅ Production build now completes successfully in ~20 seconds

### Test Files (Non-blocking)
Test files are excluded from production build via tsconfig.json but can run separately via vitest:
- Tests use vitest framework with global test functions
- Test type definitions configured in tsconfig.test.json
- Tests don't affect production runtime

### HMR WebSocket (Expected)
Hot Module Replacement (HMR) WebSocket connections may show connection errors in the browser console when running in Replit. This is expected behavior due to the Replit proxy environment and doesn't affect app functionality.

## Recent Changes

### November 2, 2025 - Replit Environment Setup
- Configured Vite to run on port 5000 for Replit compatibility
- Updated server config to bind to 0.0.0.0 for external access
- Configured HMR for WebSocket secure connections
- Installed missing Tailwind CSS plugin (`@tailwindcss/aspect-ratio`)
- Set up environment variables in Replit Secrets
- Configured deployment for Replit Autoscale
- Verified app loads and displays landing page correctly

## Development Notes

### Running the App
The dev server is automatically started via the configured workflow. Changes to code will trigger hot module replacement (HMR).

### Building for Production
```bash
npm run build
```

This will:
1. Run TypeScript type checking
2. Build optimized production bundles
3. Generate code-split chunks for better performance
4. Output to `dist/` directory

### Code Quality
```bash
npm run lint        # Run ESLint
npm run lint:fix    # Fix ESLint errors automatically
npm run format      # Format code with Prettier
```

## Legal Disclaimer

TradeX Pro is a simulation platform for educational purposes only. No real money is involved. Not affiliated with IC Markets or any financial institution. Virtual trading does not guarantee real-world results.

## Support

For issues or questions about the Replit deployment, check:
1. Workflow logs in the Replit console
2. Browser console for client-side errors
3. Supabase dashboard for database/auth issues
4. Twelve Data API dashboard for market data issues
