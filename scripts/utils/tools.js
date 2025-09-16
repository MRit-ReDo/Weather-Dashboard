const createURL = (city,unit) => {
    return `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=8564a8373e6a5ada37166002c90f3f9a&units=${unit}`
}

const displayPrompts = (initial,added,text) => {
    const element = document.querySelector(initial);
    element.innerHTML = text;
    element.classList.add(added);
    setTimeout(() => {
        element.classList.remove(added);
        document.querySelector(".city-input").value = "";
    },1500)
}

export {createURL,displayPrompts};