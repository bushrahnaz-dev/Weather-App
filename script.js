const input=document.querySelector('input')
const searchBtn=document.querySelector('button')
const city=document.querySelector('.place-name strong')
const country=document.querySelector('.place-name p')
const temp=document.querySelector('.temp strong')
const weatherCondition=document.querySelector('.temp span')
const humidity=document.querySelector('.humidity span')
const windSpeed=document.querySelector('.wind-speed span')
const pressure=document.querySelector('.pressure span')
const weatherIcon=document.querySelector('.weather-icon')

const baseURL='https://geocoding-api.open-meteo.com/v1/search'

function getWeatherCondition(code){
   if(code===0){
    return {
      condition:'Clear Sky',
      image:'/images/clear.png'
     }
   }
   else if(code===1){
     return {condition:'Mainly Clear',
      image:'/images/mainly-clear.png'
     }
   }
   else if(code===2){
     return {condition:'Partly Cloudy',
      image:'/images/partly-cloudy.png'
     }
   }
   else if(code===3){
     return{condition:'Overcast',
      image:'/images/overcast.png'
     } 
   }
   else if(code===45 || code===48){
     return {condition:'Fog',
      image:'/images/fog.png'
     }
   }
   else if(code===51 || code===53 || code===55){
     return {condition:'Drizzle',
      image:'/images/drizzle.png'
     }
   }
   else if(code===61 || code===63 || code===65){
     return {condition:'Rain',
      image:'/images/rain.png'
     }
   }
   else if(code===71 || code===73 || code===75){
     return {condition:'Snow',
      image:'/images/snowy.png'
     }
   }
   else if(code===80 || code===81 || code===82){
     return {condition:'Rain Showers',
      image:'/images/rain-shower.png'
     }
   }
   else if(code===95 || code===96 || code===99){
     return {condition:'Thunderstorm',
      image:'/images/thunderstorm.png'
     }
   }
   else{
    return 'Unknown Weather';
}
}

async function getWeather(){
    const searchCity=input.value.trim();
    if(!searchCity){
        alert('please enter a city name.')
        return;
    } 
    searchBtn.disabled=true;
    try{
        const url=`${baseURL}?name=${encodeURIComponent(searchCity)}&count=1&language=en&format=json`
const response = await fetch(url);
if(!response.ok){
    throw new Error('Something went wrong!')
}
    const data=await response.json();
   if(!data.results || data.results.length===0) {
    alert('city not found!');
    return;
   }
   const cityData=data.results[0];
   const latitude=cityData.latitude;
const longitude=cityData.longitude;
const weatherURL = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,weather_code,wind_speed_10m,surface_pressure&timezone=auto`;
const weatherResponse=await fetch(weatherURL);
if(!weatherResponse.ok){
  throw new Error('Unable to fetch weather!')
}
const weatherData=await weatherResponse.json();
  
city.innerText=cityData.name;
country.innerText=cityData.country;
 temp.innerText= `${weatherData.current.temperature_2m}°C`;
weatherCondition.innerHTML= getWeatherCondition(weatherData.current.weather_code).condition;
weatherIcon.src=getWeatherCondition(weatherData.current.weather_code).image;
humidity.innerText= `${weatherData.current.relative_humidity_2m} %`;
windSpeed.innerText= `${weatherData.current.wind_speed_10m} Km/h`;
pressure.innerText= `${weatherData.current.surface_pressure} hPa`;

input.value=''

}
catch(error){
    alert(error.message )
}
   finally{
    searchBtn.disabled=false;
   }    

};

searchBtn.addEventListener('click',()=>{
   getWeather();
})
input.addEventListener('keydown',(event)=>{
    if(event.key==='Enter'){
        getWeather();
    }
})