console.log("به اپلیکیشن آب و هوا خوش آمدید!")
console.log("فایل جاوااسکریپت با موفقیت به HTML وصل شد.")

const weather = {
    city: "مشهد",
    temperature: 4,
    condition: "Sunny",
    min_temp: -5,
    max_temp: 15,
};

function showWeather(data){
    const cityElement = document.querySelector("#city");
    cityElement.value = data.city;
    const tempElement = document.querySelector("#temperature");
    tempElement.textContent = `${data.temperature}°C`;
    // tempElement.textContent = data.temperature;
    const conditionElement = document.querySelector("#condition");
    conditionElement.textContent = data.condition;
    const mintempElement = document.querySelector("#min_temp");
    mintempElement.querySelector("bdi").textContent = `${data.min_temp}°C`;
    const maxtempElement = document.querySelector("#max_temp");
    maxtempElement.textContent = `${data.max_temp}°C`;
}

showWeather(weather)

// console.log(cityElement)
// console.log(tempElement)

