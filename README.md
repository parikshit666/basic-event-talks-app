# Basic Event Talks App

A simple web application to display event talks and sessions. This project uses a Node.js/Express backend to serve a static frontend and provides an API endpoint to retrieve talk data from a JSON file.

## Features

- **Static Frontend**: Serves HTML, CSS, and client-side JavaScript.
- **REST API**: A simple GET endpoint to fetch talk data.
- **Multi-Field Search**: Search for talks by **category** or **speaker** name.
- **Interactive Filtering**: Click on any category tag or speaker name to instantly filter the schedule.
- **Data-Driven**: Easily update talks by modifying a central JSON file.
- **Responsive Design**: Built with modern CSS for a clean look.

## Tech Stack

- **Backend**: [Node.js](https://nodejs.org/), [Express](https://expressjs.com/)
- **Frontend**: HTML5, Vanilla CSS, Vanilla JavaScript
- **Data Storage**: JSON file

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v14 or higher recommended)
- [npm](https://www.npmjs.com/) (comes with Node.js)

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/parikshit666/basic-event-talks-app.git
   cd basic-event-talks-app
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

### Running the App

Start the server using the npm script:

```bash
npm start
```

The application will be running at `http://localhost:3000`.

## API Endpoints

### GET `/api/talks`

Returns a list of all event talks.

**Response Example:**
```json
[
  {
    "id": 1,
    "title": "The Future of AI in Web Development",
    "speakers": ["Alex Rivera", "Jordan Smith"],
    "categories": ["AI", "WebDev", "Future"],
    "duration": "1h",
    "description": "Explore how generative AI is transforming the landscape of front-end and back-end development."
  }
]
```

## Project Structure

```text
├── data/
│   └── talks.json      # JSON data for event talks
├── public/
│   ├── css/            # Stylesheets
│   ├── js/             # Client-side JavaScript
│   └── index.html      # Main entry point for frontend
├── server.js           # Express server logic
└── package.json        # Project metadata and dependencies
```

## License

This project is licensed under the ISC License.
