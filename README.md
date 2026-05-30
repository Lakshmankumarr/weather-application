# Weather Application

A responsive web application that retrieves and displays real-time weather information for any city using the OpenWeatherMap API.

## Overview

This project demonstrates how to integrate a third-party REST API into a client-side web application using JavaScript. Users can search for a city and view current weather conditions including temperature, humidity, wind speed, and weather description.

## Features

- Search weather by city name
- Real-time weather data retrieval
- Temperature display in Celsius
- Humidity information
- Wind speed information
- Weather condition description
- Error handling for invalid city names
- Responsive user interface

## Technologies Used

- HTML5
- CSS3
- JavaScript (ES6+)
- OpenWeatherMap API

## Project Structure

```text
weather-app/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

## How It Works

1. User enters a city name.
2. JavaScript sends an HTTP request to the OpenWeatherMap API.
3. The API returns weather data in JSON format.
4. The application parses the response and updates the UI dynamically.

## Installation

### Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/weather-app.git
```

### Navigate to the Project Directory

```bash
cd weather-app
```

### Run the Application

Open `index.html` in a browser

or

Use VS Code Live Server.

## API Configuration

Obtain a free API key from OpenWeatherMap.

Replace the following line in `script.js`:

```javascript
const apiKey = "YOUR_API_KEY";
```

with:

```javascript
const apiKey = "YOUR_ACTUAL_API_KEY";
```

## Future Enhancements

- 5-day weather forecast
- Weather icons
- Geolocation support
- Search history
- Dark/Light mode
- Temperature unit conversion
- Loading animations

## Learning Outcomes

This project helped in understanding:

- API integration
- Fetch API
- Asynchronous JavaScript
- JSON data handling
- DOM manipulation
- Error handling
- Frontend application development

## Live Demo

Add your GitHub Pages URL here:

```text
https://YOUR_USERNAME.github.io/weather-app/
```

## Author

Lakshman
