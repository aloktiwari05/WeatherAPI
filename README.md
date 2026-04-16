🌦️ Weather App (Node.js + Express)

A simple weather application that fetches real-time weather data using the WeatherAPI. Built with Node.js, Express, EJS, and styled using basic HTML/CSS.

🚀 Features
Search weather by city name
Displays temperature, condition, and location
Server-side rendering using EJS
Clean and minimal UI
🛠️ Tech Stack
Node.js
Express
EJS (templating engine)
Axios (API requests)
Dotenv (environment variables)
Nodemon (development)
📦 Dependencies

Make sure the following packages are installed:

express
ejs
axios
dotenv
nodemon
📁 Project Structure
weather-app/
│
├── views/            # EJS templates
│   └── index.ejs
│
├── public/           # Static files (CSS)
│   └── style.css
│
├── .env              # Environment variables
├── app.js            # Main server file
├── package.json
└── README.md
🔑 Environment Variables

Create a .env file in the root directory and add:

WEATHER_API_KEY=your_api_key_here

Get your API key from: https://www.weatherapi.com/

⚙️ Installation & Setup
Clone the repository:
git clone https://github.com/your-username/weather-app.git
cd weather-app
Install dependencies:
npm install
Add your API key in .env
Run the app:
npx nodemon app.js
Open in browser:
http://localhost:3000
🧠 How It Works
User enters a city name
Server sends request to WeatherAPI using Axios
API response is processed and passed to EJS template
Weather data is rendered dynamically on the page
📸 Screenshot (Optional)

Add a screenshot of your app here

📌 Notes
Make sure .env is added to .gitignore
Handle API errors (invalid city, network issues)
You can expand this project with forecast data, icons, or geolocation
📄 License

This project is open-source and free to use.
