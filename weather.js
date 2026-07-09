const API_KEY = "YOUR_API_KEY";

const map = L.map('map').setView([20.5937,78.9629],5);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{
attribution:'© OpenStreetMap'
}).addTo(map);

let marker;

map.on("click",function(e){

const lat=e.latlng.lat;
const lon=e.latlng.lng;

if(marker){
map.removeLayer(marker);
}

marker=L.marker([lat,lon]).addTo(map);

weatherByCoordinates(lat,lon);

});

function searchWeather(){

const city=document.getElementById("city").value;

fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`)
.then(res=>res.json())
.then(data=>{

const lat=data.coord.lat;
const lon=data.coord.lon;

map.setView([lat,lon],10);

if(marker){
map.removeLayer(marker);
}

marker=L.marker([lat,lon]).addTo(map);

displayWeather(data);

forecast(lat,lon);

});

}

function weatherByCoordinates(lat,lon){

fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`)
.then(res=>res.json())
.then(data=>{

displayWeather(data);

forecast(lat,lon);

});

}

function displayWeather(data){

document.getElementById("weather").innerHTML=`

<h2>${data.name}</h2>

<h3>${data.main.temp} °C</h3>

<p>${data.weather[0].description}</p>

<p>Humidity : ${data.main.humidity}%</p>

<p>Wind : ${data.wind.speed} m/s</p>

`;

}

function forecast(lat,lon){

fetch(`https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`)
.then(res=>res.json())
.then(data=>{

let html="";

for(let i=0;i<data.list.length;i+=8){

const item=data.list[i];

html+=`

<div class="card">

<h4>${item.dt_txt.split(" ")[0]}</h4>

<p>${item.main.temp} °C</p>

<p>${item.weather[0].main}</p>

</div>

`;

}

document.getElementById("forecast").innerHTML=html;

});

}