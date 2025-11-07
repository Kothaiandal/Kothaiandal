// Live Weather Dashboard JavaScript File

// Function to get weather details when user clicks the button
async function getWeather() {
  // Get the city name entered by the user
  const city = document.getElementById("cityInput").value;

  // Your OpenWeatherMap API Key (replace with your own key)
  const apiKey = "YOUR_API_KEY";

  // API URL to get weather data in metric (Celsius) units
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    // Fetch data from the API
    const response = await fetch(url);

    // Convert the response to JSON format
    const data = await response.json();

    // Check if the city is
