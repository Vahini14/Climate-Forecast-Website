const apiKey = "62d7575c1bd6abf981315908755ba338"; // Replace with your real OpenWeatherMap key

function setWeatherBackground(condition) {
  const body = document.body;

  if (condition.includes("rain")) {
    body.style.backgroundImage = "url('https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=1350&q=80')";
  } else if (condition.includes("cloud")) {
    body.style.backgroundImage = "url('https://images.unsplash.com/photo-1499346030926-9a72daac6c63?auto=format&fit=crop&w=1350&q=80')";
  } else if (condition.includes("clear")) {
    body.style.backgroundImage = "url('https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1350&q=80')";
  } else if (condition.includes("snow")) {
    body.style.backgroundImage = "url('https://images.unsplash.com/photo-1608889175620-69716b3fcb7e?auto=format&fit=crop&w=1350&q=80')";
  } else {
    body.style.backgroundImage = "url('https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=1350&q=80')";
  }

  body.style.backgroundSize = "cover";
  body.style.backgroundPosition = "center";
  body.style.backgroundRepeat = "no-repeat";
}

function getWeather() {
  const city = document.getElementById("cityInput").value;
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  fetch(url)
    .then(response => response.json())
    .then(data => {
      const weatherDiv = document.getElementById("weatherResult");

      if (data.cod === 200) {
        const condition = data.weather[0].description.toLowerCase();
        setWeatherBackground(condition); // change background dynamically

        weatherDiv.innerHTML = `
          <h3>${data.name}, ${data.sys.country}</h3>
          <p>Temperature: ${data.main.temp} °C</p>
          <p>Weather: ${data.weather[0].description}</p>
          <p>Humidity: ${data.main.humidity}%</p>
          <p>Wind Speed: ${data.wind.speed} m/s</p>
        `;
      } else {
        weatherDiv.innerHTML = `<p>City not found</p>`;
      }
    })
    .catch(error => {
      console.log("Error:", error);
    });
}
