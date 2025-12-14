document.addEventListener("DOMContentLoaded", ()=>{
    const cityInput = document.getElementById("city-input");
    const getWeatherBtn = document.getElementById("get-weather-btn");
    const weatherInfo = document.getElementById("weather-info");
    const cityName = document.getElementById("city-name");
    const temperature = document.getElementById("temperature");
    const description = document.getElementById("description");
    const errorMessage = document.getElementById("error-message");
    const API_key = "23cb4deaee603f0a70dc15abf110dfc8";


    getWeatherBtn.addEventListener("click", async()=>{
        const city = cityInput.value.trim();
        if(!city) return;

        try {
           const weatherData =  await fetchWeather(city);
           displayWeatherData(weatherData);
        } catch (error) {
            showError();
            
        }
        
        

    });

    async function fetchWeather(city){
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_key}`;

        // weatherInfo.classList.remove("hidden")
        const response = await fetch(url);
        console.log(typeof response);
        console.log("Response: ",response);
        
        if(!response.ok){
            throw new Error("Enter correct CITY NAME");

        }

        const data = await response.json()
        return data;
    }
    function displayWeatherData(data){
        weatherInfo.classList.remove("hidden");
         errorMessage.classList.add("hidden");
        console.log(data)

        const {name, main, weather} = data

        cityName.textContent = name;
        temperature.textContent = `Temperature: ${main.temp}`
        description.textContent = `Description: ${weather[0].description}`

    }
    function showError(){
        weatherInfo.classList.add("hidden");
        errorMessage.classList.remove("hidden");
    }
} );