// OpenWeatherMap API Key
// OpenWeatherMap API Key
const apiKey = "YOUR_API_KEY";

// Hardcoded city
const city = "London";

// API URL
const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

axios.get(url)

.then(function(response){

    console.log(response.data);

    const data = response.data;

    const cityName = data.name;
    const temperature = data.main.temp;
    const description = data.weather[0].description;
    const icon = data.weather[0].icon;

    document.getElementById("city").innerText = cityName;

    document.getElementById("temperature").innerText =
        temperature + " °C";

    document.getElementById("description").innerText =
        description;

    document.getElementById("icon").src =
        `https://openweathermap.org/img/wn/${icon}@2x.png`;

})

.catch(function(error){

    console.log("Error fetching weather data:", error);

});