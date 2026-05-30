const apiKey = "a9a2fc1797dbfb87d140e3e9f5fbe7d9";

const searchBtn =
document.getElementById("searchBtn");

const cityInput =
document.getElementById("cityInput");

const weatherResult =
document.getElementById("weatherResult");

searchBtn.addEventListener("click", async () => {

    const city = cityInput.value;

    if(city === "")
    {
        alert("Please enter a city");
        return;
    }

    try
    {
        const response =
        await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
        );

        const data = await response.json();

        if(data.cod !== 200)
        {
            weatherResult.innerHTML =
            `<p>City not found</p>`;
            return;
        }

        weatherResult.innerHTML = `
            <h2>${data.name}</h2>
            <p>Temperature: ${data.main.temp} °C</p>
            <p>Weather: ${data.weather[0].description}</p>
            <p>Humidity: ${data.main.humidity}%</p>
            <p>Wind Speed: ${data.wind.speed} m/s</p>
        `;
    }
    catch(error)
    {
        weatherResult.innerHTML =
        `<p>Error fetching weather data</p>`;
    }

});