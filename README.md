# Work Item Tracker

A minimal work item tracking system with backend API and React frontend.

## Quick Start

```bash
# Install dependencies
npm run install-all

# Run development
npm run dev

# Run with Docker
docker-compose up --build
```

## Architecture

- **Backend**: NestJS API (`/server`)
- **Frontend**: React SPA (`/client`) 
- **Storage**: In-memory (easily replaceable)

## API Endpoints

- `GET /api/work-items` - List all work items
- `POST /api/work-items` - Create new work item

## Future Service Separation

The work item logic is contained in `/server/work-items/` module and can be extracted to an independent service by:

1. Moving work-items module to separate service
2. Adding database layer
3. Implementing service communication (REST/gRPC)
4. Updating docker-compose.yml

## Quality Checks

```bash
npm run lint  # ESLint
npm test      # Jest tests
```