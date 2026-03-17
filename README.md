# Chat App

A real-time chat application built to learn and experiment with WebSockets using Socket.io across a TypeScript full-stack setup.

## About

This project was built with one specific goal: understanding how WebSockets work in practice. Users can create named chat rooms and exchange messages in real time. Authentication is intentionally minimal (just a name input) and data is stored in memory — the focus is entirely on the real-time communication layer.

## Features

- Real-time messaging via WebSockets (Socket.io)
- Create and join multiple chat rooms
- Simple name-based login (no registration required)
- In-memory data handling — no database dependency
- TypeScript on both frontend and backend

## Tech Stack

| Layer    | Technology                                 |
| -------- | ------------------------------------------ |
| Backend  | Node.js, Express.js, TypeScript, Socket.io |
| Frontend | Next.js, TypeScript, Socket.io client      |
