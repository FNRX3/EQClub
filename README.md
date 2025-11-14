# Creative EQ Club

A simple one-page website for Creative EQ Club, focusing on emotional intelligence education for children.

## Features

- Modern, colorful design inspired by Club Hub
- Information about emotional intelligence
- Review system where visitors can add their name and review
- Responsive design for mobile and desktop

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the server:
```bash
npm start
```

3. Open your browser and navigate to:
```
http://localhost:3000
```

## Project Structure

- `server.js` - Express server with API routes
- `public/index.html` - Main HTML page
- `public/style.css` - Styling
- `public/script.js` - Client-side JavaScript
- `reviews.json` - Stores reviews (created automatically)

## API Endpoints

- `GET /` - Serves the main page
- `GET /api/reviews` - Get all reviews
- `POST /api/reviews` - Add a new review (requires `name` and `review` in JSON body)


