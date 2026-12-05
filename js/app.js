console.log("به اپلیکیشن آب و هوا خوش آمدید!")
console.log("فایل جاوااسکریپت با موفقیت به HTML وصل شد.")

const weather = {
    city: "تهران، تهران",
    temperature: "۱۴",
    condition: "باران ملایم",
    min_temp: "۱۷",
    max_temp: "۲۱",
};

function renderCurrent(data){
    const cityElement = document.querySelector("#city");
    cityElement.value = data.city;
    const tempElement = document.querySelector("#temperature");
    tempElement.textContent = `${data.temperature}°`;
    // tempElement.textContent = data.temperature;
    const conditionElement = document.querySelector("#condition");
    conditionElement.textContent = data.condition;
    const mintempElement = document.querySelector("#min_temp");
    mintempElement.querySelector("bdi").textContent = `${data.min_temp}°`;
    const maxtempElement = document.querySelector("#max_temp");
    maxtempElement.textContent = `${data.max_temp}°`;
}

renderCurrent(weather)

