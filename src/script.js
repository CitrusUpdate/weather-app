// let lat; szerokosc geograficzna
// let long; dlugosc geograficzna

const apiKey = "";

function startApp() {
    if(navigator.geolocation) {
        navigator.geolocation.getCurrentPosition((position) => {
            const lat = position.coords.latitude;
            const long = position.coords.longitude;

            getWeatherData(lat, long);
        }, (error) => {
            console.error("Geolocation error:", error);
        });
    }
}

async function getWeatherData(lat, long) {
    console.log(`lat: ${lat} ${long}`);

    let url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${long}&units=metric&appid=${apiKey}`;
    console.log(url);

    /* fetch(url).then((response) => {
        response.json().then((data) => {
            console.log(data);
            updateWeatherData(data);
        });
    }); */

    try {   
        const response = await fetch(url);
        if(!response.ok) {
            throw new Error(`ERROR: ${response.status}`);
        }

        const data = await response.json();

        console.log(data);
        updateWeatherData(data, lat, long);
    } catch(error) {
        console.error("ERROR:", error);
    }
}

function updateWeatherData(data, lat, long) {
    /* const temp = data.main.temp;
    const pressure = data.main.pressure;
    const humidity = data.main.humidity;
    const windSpeed = data.wind.speed;
    const cloudsPercentage = data.clouds.all; */

    const { temp, pressure, humidity } = data.main;
    const { speed: windSpeed } = data.wind;
    const { all: cloudsPercentage } = data.clouds;
    const city = data.name;
    const sunRise = new Date(data.sys.sunrise * 1000);
    const sunSet = new Date(data.sys.sunset * 1000);

    document.getElementById("temp").textContent = `${Math.round(temp)}°C`;
    document.getElementById("pressure").textContent = `${pressure}hPa`;
    document.getElementById("humidity").textContent = `${humidity}%`;
    document.getElementById("windSpeed").textContent = `${windSpeed.toFixed(2)}m/s`;
    document.getElementById("cloudsPerc").textContent = `${cloudsPercentage}%`;
    // sunRise.getHours() + ":" + (sunRise.getMinutes() < 10 ? "0" + sunRise.getMinutes() : sunRise.getMinutes()); 
    document.getElementById("sunRise").textContent = sunRise.toLocaleTimeString("pl-PL", {
        hour: "2-digit",
        minute: "2-digit"
    });
    // sunSet.getHours() + ":" + (sunSet.getMinutes() < 10 ? "0" + sunSet.getMinutes() : sunSet.getMinutes());
    document.getElementById("sunSet").textContent = sunSet.toLocaleTimeString("pl-PL", {
        hour: "2-digit",
        minute: "2-digit"
    });

    const iconCode = data.weather[0].icon;
    const imgUrl = "https://openweathermap.org/img/wn/" + iconCode + "@2x.png";
    document.getElementById("currentWeatherImg").setAttribute("src", imgUrl);

    const locationLink = document.getElementById("locationLink");
    locationLink.textContent = city;
    locationLink.href = `https://openstreetmap.org/#map=9/${lat}/${long}`
}