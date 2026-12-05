# Catalogger
A simple music review tracking web application built with MEAN stack. \
Project for web frameworks module.

## Features
- User registration and login (Passport.js)
- View album reviews — title, artist/band, star rating, Spotify link, comment, date reviewed
- Responsive design (Bootstrap)

## Setup

1. Clone and install:
   ```
   git clone https://github.com/rlock111/Catalogger.git
   cd Catalogger
   npm install
   ```
2. Create a `.env` file in the project root:
   ```
   MONGODB_URI=MongoDB Atlas connection string
   SESSION_SECRET=any long random string
   ```
3. Create a self-signed SSL certificate (Git Bash):
   ```
   mkdir sslcert && cd sslcert
   MSYS_NO_PATHCONV=1 openssl req -x509 -newkey rsa:2048 -nodes -keyout key.pem -out cert.pem -days 365 -subj "/CN=localhost" -addext "subjectAltName=DNS:localhost,IP:127.0.0.1"
   cd ..
   ```
4. Start the app:
   ```
   npm start
   ```
   Open http://localhost:3000 or https://localhost.

## Live version
https://catalogger-rl.onrender.com
