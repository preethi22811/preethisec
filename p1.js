// //json

// console.log("===Hour 1: JSON BASICS ===");

// let student = {
//     name: "preethi",
//     age: 20,
//     marks: [80, 90, 78]
// };

// let jsonString = JSON.stringify(student);
// console.log("JSON STRING:", jsonString);

// //convert JSON string object
// let parsedobj = JSON.parse(jsonString);
// console.log("Parsed Object:", parsedobj);

// let Books = [
//     { 
//         title: "Book One",
//         author: "Author A",
//         year: 2001
//     },
//     { 
//         title: "Book two",
//         author: "Author b",
//         year: 2002
//     }
// ];
// console.log(Books);

// console.log("===Hour 2: AJAX with Fetch===");
// fetch("https://jsonplaceholder.typicode.com/posts/1")
//     .then(response => response.json())
//     .then(data => console.log("Fetched Data:",data))
//     .catch(error => console.error("Error:",error));

//     console.log("===Hour 2: AJAX with Fetch===");
// fetch("https://jsonplaceholder.typicode.com/posts/")
//     .then(response => response.json())
//     .then(data => console.log("Fetched Data:",data))
//     .catch(error => console.error("Error:",error));

//     // fetch all users anda how in console + page
//     fetch("https://jsonplaceholder.typicode.com/users")
//     .then(res => res.json())
//     .then(users => {
//         let output = "<h3>User List</h3>";
//         users.forEach(user => {
//             output += `<li>${user.name} ${user.email})</li>`;
//             });
//             output += "</ul>";
//             document.body.innerHTML += output;
//         });
//         // weather info Fetcher Project
//         console.log("=== Weather Info Fetcher===");



//   oredefined city -> coordinates
// const cityCoords = {
//     "bangalore": { lat: 12.97, lon: 77.59 },
//     "delhi": { lat: 28.61, lon: 77.23 },
//     "mumbai": { lat: 19.07, lon: 72.87 },
//     "london": { lat: 51.51, lon: -0.13 },
//     "new york": { lat: 40.71, lon: -74.01 }
// };

// // Event listener for button
// document.getElementById("fetchBtn").addEventListener("click", () => {
//     let city = document.getElementById("cityInput").value.toLowerCase();

//     if (!cityCoords[city]) {
//         document.getElementById("Weather").innerHTML = "⚠️ City not in list!";
//         return;
//     }

//     let coords = cityCoords[city];
//     let url = `https://api.open-meteo.com/v1/forecast?latitude=${coords.lat}&longitude=${coords.lon}&current_weather=true`;

//     // AJAX Fetch
//     fetch(url)
//         .then(res => res.json())
//         .then(data => {
//             if (data.current_weather) {
//                 document.getElementById("Weather").innerHTML = `
//                     <h3>Weather in ${city}</h3>
//                     <p>🌡️ Temp: ${data.current_weather.temperature}°C</p>
//                     <p>🍃 Wind: ${data.current_weather.windspeed} km/h</p>
//                     <p>⏲️ Time: ${data.current_weather.time}</p>
//                 `;
//             } else {
//                 document.getElementById("Weather").innerHTML = "⚠️ Weather data not available!";
//             }
//         })
//         .catch(err => {
//             console.error(err);
//             document.getElementById("Weather").innerHTML = "⚠️ Error fetching weather data!";
//         });
// });

// weather.js

const cityCoords = {
    "bangalore": { lat: 12.97, lon: 77.59 },
    "delhi": { lat: 28.61, lon: 77.23 },
    "mumbai": { lat: 19.07, lon: 72.87 },
    "london": { lat: 51.51, lon: -0.13 },
    "new york": { lat: 40.71, lon: -74.01 }
};

$(document).ready(function () {
    $("#fetchBtn").on("click", function () {
        let cityInput = $("#cityInput").val().trim().toLowerCase();

        if (!cityCoords[cityInput]) {
            $("#Weather").html("⚠️ City not in list!");
            return;
        }

        let coords = cityCoords[cityInput];
        let url = `https://api.open-meteo.com/v1/forecast?latitude=${coords.lat}&longitude=${coords.lon}&current_weather=true`;

        $.getJSON(url)
            .done(function (data) {
                if (data.current_weather) {
                    let cityDisplay = cityInput.charAt(0).toUpperCase() + cityInput.slice(1);
                    $("#Weather").html(`
                        <h3>Weather in ${cityDisplay}</h3>
                        <p>🌡️ Temp: ${data.current_weather.temperature}°C</p>
                        <p>🍃 Wind: ${data.current_weather.windspeed} km/h</p>
                        <p>⏲️ Time: ${new Date(data.current_weather.time).toLocaleString()}</p>
                    `);
                } else {
                    $("#Weather").html("⚠️ Weather data not available!");
                }
            })
            .fail(function (jqxhr, textStatus, error) {
                console.error("Fetch error:", textStatus, error);
                $("#Weather").html("⚠️ Could not fetch weather data!");
            });
    });
});
