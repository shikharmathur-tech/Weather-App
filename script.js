const city_input = document.getElementById("city-input");
const search_button = document.getElementById("search-btn");
const city_name = document.getElementById("city-name");
const Temperature = document.getElementById("temperature");
const Description = document.getElementById("description");
const Humidity = document.getElementById("humidity");
const Wind_speed = document.getElementById("wind-speed");

search_button.addEventListener('click', function() {
    const city = city_input.value.trim().toLowerCase();

    if (city === "") {
        para.textContent = "City not found!";
        return;
    }
    const data = weather_data[city];
    if(data){
        para.textContent = "";
        const firstchar = city.charAt(0).toUpperCase();
        const word = city.slice(1);
        city_name.textContent = firstchar + word;
        Temperature.textContent = data.Temperature;
        Description.textContent = data.Description;
        Humidity.textContent = "Humidity : " + data.Humidity;
        Wind_speed.textContent = "Wind Speed : " + data.Wind_speed;
        city_input.value = "";
        weather_card.style.display = "block";
    }
    else{
        para.textContent = "City not found!";
    }
    console.log(data);
})

city_input.addEventListener('keydown',function(e){
    if(e.key === "Enter"){
        search_button.click();
    }
})
const weather_data = {
mumbai :{
    Temperature:"30°C",
    Description:"Sunny",
    Humidity:"75%",
    Wind_speed:"15 km/h"
},

delhi :{
    Temperature:"18°C",
    Description:"Foggy",
    Humidity:"65%",
    Wind_speed:"8 km/h"
},

jaipur:{
    Temperature:"24°C",
    Description:"Partly Cloudy",
    Humidity:"45%",
    Wind_speed:"12 km/h"
}
}

const para = document.querySelector("#error-message");
const weather_card = document.querySelector(".weather-container");
weather_card.style.display = "none";
