let button = document.getElementById('button');
let weather = document.getElementById("weather");

const TOKYO_URL = "https://weather.tsukumijima.net/api/forecast/city/030010";

button.addEventListener("click", function() {
    fetch(TOKYO_URL)
      .then(res => res.json())
      .then(data => {
       
        let today = data.forecasts[0];
  
        weather.innerHTML = `
          <h3>${data.location.city}の天気</h3>
          <p>${today.dateLabel}：${today.telop}</p>
          <p>最高気温：${today.temperature.max?.celsius ?? "-"}℃</p>
          <p>最低気温：${today.temperature.min?.celsius ?? "-"}℃</p>
        `;
      })
      .catch(err => {
        console.error(err);
        weather.textContent = "天気情報を取得できませんでした";
      });
  });