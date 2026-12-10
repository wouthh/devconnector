# Developer Connector

> **Historical project**
>
> This tutorial-era application is preserved for historical context and is not intended for production use. Current configuration is supplied through required environment variables.
>
> External services, deployments, and current compatibility have not been verified. Do not use production credentials with this project.

Project developed using an intermediate tutorial introducing the MERN stack (MongoDB, Express, React and Node.js).

The project consists of developing a social network for developers.

## Requirements

The client needs Node.js 20 or newer: its patched `serialize-javascript` uses the global Web Crypto API when the build loads.

## Configuration

`.env.example` documents the required `MONGO_URI` and `PASSPORT_SECRET_KEY` variables. This application does not load `.env` automatically; provide both variables through the local shell or process manager before starting it. Replace the example signing value with a local development secret.
