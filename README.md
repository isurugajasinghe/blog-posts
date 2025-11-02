# Blog Posts

## Prerequisites

Make sure you have the following installed on your machine:

- Node.js (version 20 or higher)
- npm (comes with Node.js)

## Getting Started

### 1. Clone the Repository

```bash
git clone <repository-url>
cd blog-posts
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Environment Setup

Create a `.env.local` file in the root directory of the project:

```bash
cp env.template .env.local
```

Open `.env.local` and configure the environment variables:

```
NEXT_PUBLIC_BLOG_API_URL=https://cms.viktor.ai
```

**Environment Variables:**

- `NEXT_PUBLIC_BLOG_API_URL` - The API endpoint for blog data

### 4. Run the Application

**Development Mode:**

```bash
npm run dev
```

The application will start at `http://localhost:3000`

**Production Build:**

```bash
npm run build
npm run start
```

**Linting:**

```bash
npm run lint
```

## Tech Stack

- Next.js 16
- React 19
- TypeScript
- Redux Toolkit
- Redux Saga
- Axios
- SCSS/Tailwind CSS

## Troubleshooting

**Port already in use:**

If port 3000 is already in use, you can run the app on a different port:

```bash
PORT=3001 npm run dev
```

**Node version issues:**

Make sure you're using Node.js version 20 or higher:

```bash
node --version
```

**Dependencies issues:**

If you encounter any dependency issues, try deleting `node_modules` and reinstalling:

```bash
rm -rf node_modules package-lock.json
npm install
```
