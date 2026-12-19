const city_input = document.getElementById("city-input");
const search_button = document.getElementById("search-btn");
const city_name = document.getElementById("city-name");
const Temperature = document.getElementById("temperature");
const Description = document.getElementById("description");
const Humidity = document.getElementById("humidity");
const Wind_speed = document.getElementById("wind-speed");

const para = document.querySelector("#error-message");
const weather_card = document.querySelector(".weather-container");

weather_card.style.display = "none";

search_button.addEventListener('click', function() {
    const city = city_input.value.trim();

    if (city === "") {
        para.textContent = "Please enter a city name!";
        return;
    }

    para.textContent = "";
    getweather(city);
});

city_input.addEventListener('keydown', function(e) {
    if (e.key === "Enter") {
        search_button.click();
    }
});

function getweather(city) {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;

    fetch(url)
        .then(function(response) {
            if (!response.ok) {
                throw new Error("Unable to fetch weather!");
            }

            return response.json();
        })
        .then(function(data) {
            console.log(data);

            city_name.textContent = data.name;
            Temperature.textContent = data.main.temp + "°C";
            Description.textContent = data.weather[0].description;
            Humidity.textContent = "Humidity : " + data.main.humidity + "%";
            Wind_speed.textContent = "Wind Speed : " + (data.wind.speed * 3.6) + " km/h";

            para.textContent = "";
            city_input.value = "";
            weather_card.style.display = "block";
        })
        .catch(function(error) {
            para.textContent = error.message;
            weather_card.style.display = "none";
        });
}