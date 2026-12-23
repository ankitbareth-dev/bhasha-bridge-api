# BhashaBridge API

Backend service for the BhashaBridge application, built with **Bun** and **TypeScript**.

## Prerequisites

- [Bun](https://bun.com) v1.5.0 or later

## Installation

Install project dependencies:

```bash
bun install
```

## Environment Configuration

Create a `.env` file in the project root and configure the required environment variables.

```env
PORT=4000
NODE_ENV=development
MONGODB_URI=mongodb://127.0.0.1:27017/bhashabridge
```

Refer to `.env.example` for the environment variable template.

## Available Scripts

### Development

Start the server with hot reload:

```bash
bun run dev
```

### Type Checking

Check TypeScript errors:

```bash
bun run typecheck
```

### Build

Create the production build:

```bash
bun run build
```

### Production

Run the production build:

```bash
bun run start
```

## Tech Stack

- Bun — JavaScript runtime and package manager
- TypeScript — Programming language
- ESM — Module system

## Project Status

Initial backend setup and server configuration.
