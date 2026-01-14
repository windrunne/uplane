# Uplane - Image Transform Studio

A full-stack image transformation service that removes backgrounds and flips images horizontally.

## Features

- **Image Upload**: Drag-and-drop or click to upload images (JPG, PNG, WebP up to 12MB)
- **Preview Before Transform**: See your image before processing
- **Background Removal**: Automatic background removal using remove.bg API
- **Horizontal Flip**: Images are flipped horizontally after background removal
- **Image Hosting**: Processed images are hosted with unique URLs
- **Image Management**: View, download, copy URL, and delete your processed images

## Tech Stack

### Backend
- Node.js with Express
- TypeScript
- Sharp for image processing
- Multer for file uploads
- remove.bg API integration

### Frontend
- React 18 with TypeScript
- Tailwind CSS with custom design system
- Heroicons for icons
- Framer Motion for animations
- React Dropzone for file uploads
- Vite for build tooling

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Install backend dependencies:**
```bash
cd backend
npm install
```

2. **Install frontend dependencies:**
```bash
cd frontend
npm install
```

### Development

1. **Start the backend server:**
```bash
cd backend
npm run dev
```
The server will start on http://localhost:3002

2. **Start the frontend development server:**
```bash
cd frontend
npm run dev
```
The frontend will start on http://localhost:5173

## Production Deployment

### Option 1: Single Server Deployment

Build and run both frontend and backend on the same server:

1. **Build the frontend:**
```bash
cd frontend
npm run build
```

2. **Build and start the backend:**
```bash
cd backend
npm run build
npm start
```

The backend will serve both the API and the static frontend files.

### Option 2: Separate Deployment

Deploy frontend and backend separately:

**Backend:**
```bash
cd backend
npm run build
NODE_ENV=production PORT=3002 npm start
```

**Frontend:**
Deploy the `frontend/dist` folder to any static hosting (Vercel, Netlify, etc.) and set the `VITE_API_URL` environment variable to your backend URL.

### Environment Variables

**Backend:**
| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | `3002` |
| `HOST` | Server host | `0.0.0.0` |
| `NODE_ENV` | Environment (development/production) | `development` |
| `REMOVEBG_API_KEY` | API key for remove.bg | (provided) |
| `UPLOAD_DIR` | Directory for temporary uploads | `uploads` |
| `PROCESSED_DIR` | Directory for processed images | `processed` |
| `CORS_ORIGINS` | Allowed CORS origins (comma-separated) | `*` in production |

**Frontend:**
| Variable | Description | Default |
|----------|-------------|---------|
| `VITE_API_URL` | Backend API base URL | `/api` (uses proxy in dev) |

### Docker Deployment (Optional)

Create a `Dockerfile` in the root:

```dockerfile
# Build frontend
FROM node:18-alpine AS frontend-build
WORKDIR /app/frontend
COPY frontend/package*.json ./
RUN npm ci
COPY frontend/ ./
RUN npm run build

# Build backend
FROM node:18-alpine AS backend-build
WORKDIR /app/backend
COPY backend/package*.json ./
RUN npm ci
COPY backend/ ./
RUN npm run build

# Production image
FROM node:18-alpine
WORKDIR /app
COPY --from=backend-build /app/backend/dist ./dist
COPY --from=backend-build /app/backend/node_modules ./node_modules
COPY --from=backend-build /app/backend/package.json ./
COPY --from=frontend-build /app/frontend/dist ./frontend/dist

ENV NODE_ENV=production
ENV PORT=3002
EXPOSE 3002

CMD ["node", "dist/index.js"]
```

Build and run:
```bash
docker build -t uplane .
docker run -p 3002:3002 uplane
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/images/upload` | Upload and process an image |
| GET | `/api/images` | List all processed images |
| GET | `/api/images/:id` | Get processed image file |
| GET | `/api/images/:id/info` | Get image metadata |
| DELETE | `/api/images/:id` | Delete an image |
| GET | `/health` | Health check endpoint |

## Project Structure

```
├── backend/
│   ├── src/
│   │   ├── config/         # Configuration
│   │   ├── controllers/    # Route handlers
│   │   ├── middleware/     # Express middleware
│   │   ├── routes/         # API routes
│   │   ├── services/       # Business logic
│   │   ├── types/          # TypeScript types
│   │   └── index.ts        # Entry point
│   ├── package.json
│   └── tsconfig.json
│
├── frontend/
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── config/         # Frontend configuration
│   │   ├── services/       # API client
│   │   ├── types/          # TypeScript types
│   │   ├── utils/          # Utility functions
│   │   ├── App.tsx         # Main app component
│   │   ├── index.css       # Global styles
│   │   └── main.tsx        # Entry point
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.ts
│
└── README.md
```

## License

MIT
