# GameTrackr Client

Angular front end of [GameTrackr](https://github.com/Pr3DaSniP/GameTrackr), a video game library tracker. It talks to the [GameTrackr API](https://github.com/Pr3DaSniP/GameTrackr-API) to handle accounts, game search and each user's personal library.

> **To run the whole app** (client, API and database) with a single command, use the main repository: [GameTrackr](https://github.com/Pr3DaSniP/GameTrackr). This README focuses on developing the client.

## Tech stack

- Angular, TypeScript
- nginx to serve the compiled app and forward API calls (Docker)
- Docker (see the `Dockerfile`)

## How it talks to the API

The client calls the API through a relative URL, `/api`, defined in `src/environments/environment.ts`:

```typescript
export const environment = {
  production: false,
  apiUrl: '/api'
};
```

The `/api` prefix is forwarded to the API by a reverse proxy, so the browser only ever talks to a single origin (no CORS setup, and the authentication cookie works as is):

- **In Docker**, nginx does it (see `nginx.conf`).
- **During local development**, the Angular dev server does it (see `proxy.conf.json`).

## Run with Docker

The simplest way is to use the [main repository](https://github.com/Pr3DaSniP/GameTrackr), which starts the client, the API and the database together:

```bash
docker compose up --build
```

The `Dockerfile` of this repository builds the app in a Node image, then serves the result with nginx. The `nginx.conf` file serves the Angular app (with a fallback to `index.html` for client-side routes) and proxies `/api/` to the API container.

## Local development

### Prerequisites

- [Node.js](https://nodejs.org/) 22 LTS (the version used by the Docker image)
- [npm](https://www.npmjs.com/)
- Angular CLI:

  ```bash
  npm install -g @angular/cli
  ```

- A running [GameTrackr API](https://github.com/Pr3DaSniP/GameTrackr-API) (see its README for the configuration)

### Installation

```bash
git clone https://github.com/Pr3DaSniP/GameTrackr-Client.git
cd GameTrackr-Client
npm install
```

### Start the dev server

1. Start the API first (`dotnet run` in the API repository, by default on `https://localhost:7197`).
2. Start the client:

   ```bash
   ng serve
   ```

The dev server runs over HTTPS and prints its address in the terminal (https://localhost:4200 by default). Your browser may ask you to accept its self-signed certificate the first time. It supports live reload: the app refreshes whenever you save a file.

The dev server forwards `/api` to the API thanks to `proxy.conf.json`. If your API listens somewhere else, change the `target` value in that file.

### Build

```bash
ng build
```

The compiled app is written to the `dist/` folder.

## Notes

- The API sets the authentication token in a `Secure` cookie. Chrome, Edge and Firefox accept it on `localhost` even without HTTPS, but Safari does not. An online deployment must use HTTPS.
- Make sure the API is running before using the client, otherwise every request will fail.
