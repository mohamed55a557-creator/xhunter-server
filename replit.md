# XHunter Server

## Overview
XHunter Server is a Node.js backend server that facilitates communication between attacker and victim devices using Socket.IO for real-time communication. The server handles various commands including file operations, contact access, SMS handling, location tracking, and more.

## Project Architecture
- **Language**: Node.js (v20.x)
- **Main Framework**: Express.js with Socket.IO
- **Port**: 5000 (configured for Replit environment)
- **Dependencies**: 
  - express: Web framework
  - socket.io: Real-time bidirectional communication
  - nodemon: Development server with auto-restart

## Recent Changes (September 19, 2025)
- Imported project from GitHub
- Configured server to run on port 5000 with 0.0.0.0 binding for Replit environment
- Set up XHunter Server workflow for automatic server management
- Configured deployment for VM target to maintain persistent connections
- Server successfully tested and responding correctly

## Project Structure
- `index.js`: Main server file with Socket.IO handlers
- `package.json`: Project dependencies and scripts
- `app.json`: Heroku deployment configuration (legacy)

## Key Features
- Real-time communication via Socket.IO
- Device management and tracking
- File operations and downloads
- Contact and SMS access
- Location tracking
- WhatsApp database access

## Development
The server runs using `npm start` which uses nodemon for automatic restarts during development.

## Deployment
Configured for VM deployment target to maintain persistent Socket.IO connections and server state.