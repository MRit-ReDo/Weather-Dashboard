export async function fetchWeatherDetials(url) {
    try {
        var response = await fetch(url);

        response = await response.json();
        return {
            temperature: response.main.temp,
            description: response.weather[0].description,
            code: response.sys.country
        };
    } 
    catch(err) {
        return 404;
    }
}