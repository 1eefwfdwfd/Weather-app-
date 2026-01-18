// const lat = 28.61;
// const lon = 77.20;
// async function getInstantWeather() {
//     const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`);
//     const data = await response.json();

//     console.log(data);
// }

// getInstantWeather();




// // async function getWeatherData(cityName) {
// //     try {
// //         // Step 1: City name ko Latitude/Longitude mein badalna (No Key Needed)
// //         const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${cityName}&count=1&language=en&format=json`;
// //         const geoRes = await fetch(geoUrl);
// //         const geoData = await geoRes.json();

// //         if (!geoData.results) {
// //             alert("City nahi mili!");
// //             return;
// //         }

// //         const { latitude, longitude, name } = geoData.results[0];

// //         // Step 2: Weather data nikalna
// //         const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`;
// //         const weatherRes = await fetch(weatherUrl);
// //         const weatherData = await weatherRes.json();

// //         // Result dikhana
// //         console.log(`City: ${name}`);
// //         console.log(`Temperature: ${weatherData.current_weather.temperature}°C`);
// //         console.log(`Windspeed: ${weatherData.current_weather.windspeed} km/h`);

// //         alert(`Current temp in ${name} is ${weatherData.current_weather.temperature}°C`);

// //     } catch (error) {
// //         console.error("Kuch galti hui:", error);
// //     }


// // }

// // // Check karne ke liye function call karein
// // getWeatherData('Bangalore');

// document.querySelector('.city').innerHTML = data.name;

const apikey = "a1384f3676b8265596e9ef45041d5ef5";
const apiurl =
    "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchbox = document.querySelector(".search input");
const searchbtn = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon");

async function checkWeather(city) {
    const response = await fetch(apiurl + city + `&appid=${apikey}`);
    const data = await response.json();

    if (response.status === 404) {
        document.querySelector(".error").style.display = "block";
        document.querySelector(".weather").style.display = "none";
    } else {
        document.querySelector(".city").innerHTML = data.name;
        document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + " °C";
        document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
        document.querySelector(".wind").innerHTML = data.wind.speed + " km/h";
        document.querySelector(".weather").style.display = "block";
      document.querySelector(".error").style.display = "none";

        if (data.weather[0].main == "Clouds") {
            weatherIcon.src = "images/clouds.png";
        } else if (data.weather[0].main == "Clear") {
            weatherIcon.src = "images/clear.png";
        } else if (data.weather[0].main == "Rain") {
            weatherIcon.src = "images/rain.png";
        } else if (data.weather[0].main == "Drizzle") {
            weatherIcon.src = "images/drizzle.png";
        } else if (data.weather[0].main == "Mist") {
            weatherIcon.src = "images/mist.png";
        }
    }

    // console.log(data);
}

searchbtn.addEventListener("click", () => {
    checkWeather(searchbox.value);

});
