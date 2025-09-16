import { fetchWeatherDetials } from "./utils/fetch.js";
import { createURL,displayPrompts } from "./utils/tools.js";

let cities = JSON.parse(localStorage.getItem("cities")) || [];

const renderWeatherCards = (cities) => {
    document.querySelector(".cards").innerHTML = "";
    cities.forEach(async (city) => {
        const response = await fetchWeatherDetials(createURL(city,"metric"));
        if (response !== 404) {
            document.querySelector(".cards").innerHTML += `
            <div class="card">
                <div class="card-title">${city}<sup>${response.code}</sup></div>
                <div class="card-temperature">${response.temperature}<sup>&#x2103</sup></div>
                <div class="card-caption">${response.description}</div>
            </div>
            `
        }
    });
}

document.querySelector(".add-button").addEventListener("click", () => {
    clearTimeout();
    const inputValue = document.querySelector(".city-input").value;
    if (inputValue === "") {
        displayPrompts(".message","invalid-message","Enter a city name!");
    }
    else if (!cities.includes(inputValue)) {
        cities.push(inputValue);
        renderWeatherCards(cities);
        setTimeout(() => {
            if (cities.length === Number(document.querySelectorAll(".card").length)) {
                localStorage.setItem("cities",JSON.stringify(cities));
                displayPrompts(".message","added-message","City added!");
            }
            else {
                displayPrompts(".message","invalid-message","City does not exist!");
            }
        },250);
    }
    else {
        displayPrompts(".message","not-added-message","City already added!")
    }
})

renderWeatherCards(cities);