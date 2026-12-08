
// Wait until the HTML document has loaded.
document.addEventListener("DOMContentLoaded", function () {

    // Events for the last half of Fall B and entire Spring semester
    const events = [
        {
            date: "2026-11-17",
            name: "Chapel - Brent Mencarelli",
            type: "chapel",
            credits: 1
        },
        {
            date: "2026-11-19",
            name: "Chapel - Neena Burgher",
            type: "chapel",
            credits: 1
        },
        {
            date: "2026-11-19",
            name: "Midnight Chapel",
            type: "chapel",
            credits: 1
        },
        {
            date: "2026-11-20",
            name: "Chapel - Nate Nupanga",
            type: "chapel",
            credits: 1
        },
        {
            date: "2026-11-24",
            name: "Student Seminars",
            type: "chapel",
            credits: 1
        },
        {
            date: "2026-12-01",
            name: "Student Seminars",
            type: "chapel",
            credits: 2
        },
        {
            date: "2026-12-03",
            name: "Christmas Songs",
            type: "chapel",
            credits: 2
        },
        {
            date: "2026-12-04",
            name: "Christmas Chapel",
            type: "chapel",
            credits: 2
        },
        {
            date: "2026-11-25",
            name: "First Day of Thanksgiving Break",
            type: "academic",
            credits: 0
        },
        {
            date: "2026-11-27",
            name: "Last Day of Thanksgiving Break",
            type: "academic",
            credits: 0
        },
        {
            date: "2026-12-11",
            name: "Last Day of Fall B",
            type: "academic",
            credits: 0
        },
        {
            date: "2026-12-12",
            name: "First Day of Winter Break",
            type: "academic",
            credits: 0
        },
        {
            date: "2027-01-11",
            name: "Last Day of Winter Break",
            type: "academic",
            credits: 0
        },
        {
            date: "2027-01-12",
            name: "First Day of Spring A",
            type: "academic",
            credits: 0
        },
        {
            date: "2027-01-18",
            name: "MLK Day",
            type: "academic",
            credits: 0
        },
        {
            date: "2027-03-04",
            name: "Last Day of Spring A",
            type: "academic",
            credits: 0
        },
        {
            date: "2027-03-5",
            name: "First Day of Spring Break",
            type: "academic",
            credits: 0
        },
        {
            date: "2027-03-15",
            name: "Last Day of Spring Break",
            type: "academic",
            credits: 0
        },
        {
            date: "2027-03-16",
            name: "First Day of Spring B",
            type: "academic",
            credits: 0
        },
        {
            date: "2027-03-24",
            name: "Advising Day",
            type: "academic",
            credits: 0
        },
        {
            date: "2027-03-26",
            name: "Good Friday",
            type: "academic",
            credits: 0
        },
        {
            date: "2027-04-13",
            name: "Day of Worship",
            type: "chapel",
            credits: 3
        },
        {
            date: "2027-05-05",
            name: "Last Day of Spring B",
            type: "academic",
            credits: 0
        }
        
    ];

    // Current chapel session information
    const currentSession = {
        name: "Fall B",
        startDate: "2026-10-20",
        endDate: "2026-12-11" 
    };

    // Convert a YYYY-MM-DD date into a UTC timestamp.
    // This avoids daylight-saving-time issues when calculating days.
    function getDateTimestamp(dateString) {
        const [year, month, day] = dateString.split("-").map(Number);

        return Date.UTC(year, month - 1, day);
    }

    // Calculate the number of days between two dates.
    function getDaysBetween(startDate, endDate) {
        const start = getDateTimestamp(startDate);
        const end = getDateTimestamp(endDate);

        return Math.max(0, Math.round(
            (end - start) / (1000 * 60 * 60 * 24)
        ));
    }

    // Finds the next three academic events
    function updateUpcomingDates() {
        const container = document.getElementById(
            "upcoming-dates-container"
        );

        if (!container) return;

        // Get today's date in YYYY-MM-DD format
        const today = new Date();
        const todayString = [
            today.getFullYear(),
            String(today.getMonth() + 1).padStart(2, "0"),
            String(today.getDate()).padStart(2, "0")
        ].join("-");

        // Find future academic events and sort them by date
        const upcomingEvents = events
            .filter(event =>
                event.type === "academic" &&
                event.date >= todayString
            )
            .sort((a, b) => a.date.localeCompare(b.date));

        // Combine consecutive dates with the same event name
        const groupedEvents = [];

        upcomingEvents.forEach(event => {
            const previous = groupedEvents[groupedEvents.length - 1];

            const previousDate = previous
                ? new Date(previous.endDate + "T00:00:00Z")
                : null;

            const currentDate = new Date(event.date + "T00:00:00Z");

            const isConsecutive = previous &&
                previous.name === event.name &&
                currentDate - previousDate === 86400000;

            if (isConsecutive) {
                previous.endDate = event.date;
            } else {
                groupedEvents.push({
                    name: event.name,
                    startDate: event.date,
                    endDate: event.date
                });
            }
        });

        // Clear the existing cards
        container.innerHTML = "";

        // Display a message if no upcoming events exist
        if (groupedEvents.length === 0) {
            container.textContent = "There are no upcoming academic events.";
            return;
        }

        // Display only the three soonest events
        groupedEvents.slice(0, 3).forEach(event => {
            const cardColumn = document.createElement("div");
            cardColumn.classList.add("col-md-4");

            const card = document.createElement("div");
            card.classList.add("card", "h-100");

            const cardBody = document.createElement("div");
            cardBody.classList.add("card-body");

            // Event name
            const title = document.createElement("h5");
            title.classList.add("card-title");
            title.textContent = event.name;

            // Format the event date
            const startDate = new Date(event.startDate + "T00:00:00");
            const endDate = new Date(event.endDate + "T00:00:00");

            const formatDate = date => date.toLocaleDateString(
                "en-US",
                { month: "long", day: "numeric" }
            );

            let dateText = formatDate(startDate);

            if (event.startDate !== event.endDate) {
                dateText += " – " + formatDate(endDate);
            }

            const date = document.createElement("p");
            date.classList.add("text-muted");
            date.textContent = dateText;

            // Countdown
            const countdown = document.createElement("p");
            countdown.classList.add("milestone-countdown");

            const daysRemaining = getDaysBetween(
                todayString,
                event.startDate
            );

            countdown.textContent = daysRemaining === 0
                ? "Today!"
                : `${daysRemaining} days remaining`;

            // Assemble the card
            cardBody.appendChild(title);
            cardBody.appendChild(date);
            cardBody.appendChild(countdown);

            card.appendChild(cardBody);
            cardColumn.appendChild(card);
            container.appendChild(cardColumn);
        });
    }

    // Calendar elements
    const calendarGrid = document.getElementById("calendar-grid");
    const calendarMonth = document.getElementById("calendar-month");
    const previousButton = document.getElementById("previous-month");
    const nextButton = document.getElementById("next-month");

    // Only run this code on the calendar page
    if (calendarGrid) {
    
        // The month currently being displayed
        let currentDate = new Date();
    
        function displayCalendar() {

            const year = currentDate.getFullYear();
            const month = currentDate.getMonth();

            // Display the month and year
            const monthName = currentDate.toLocaleString("default", {
                month: "long"
            });

            calendarMonth.textContent = `${monthName} ${year}`;

            // Get information about the month
            const firstDay = new Date(year, month, 1).getDay();
            const daysInMonth = new Date(year, month + 1, 0).getDate();

            // Recreate weekday headings
            calendarGrid.innerHTML = `
                <div class="calendar-weekday">Sun</div>
                <div class="calendar-weekday">Mon</div>
                <div class="calendar-weekday">Tue</div>
                <div class="calendar-weekday">Wed</div>
                <div class="calendar-weekday">Thu</div>
                <div class="calendar-weekday">Fri</div>
                <div class="calendar-weekday">Sat</div>
            `;

            // Add empty spaces before the first day
            for (let i = 0; i < firstDay; i++) {
                const emptyDay = document.createElement("div");
                emptyDay.classList.add("calendar-day", "empty");
                calendarGrid.appendChild(emptyDay);
            }

            // Add the dates
            for (let day = 1; day <= daysInMonth; day++) {

                const dayElement = document.createElement("div");
                dayElement.classList.add("calendar-day");

                // Format the date as YYYY-MM-DD
                const dateString =
                    `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

                // Highlight today's date
                const today = new Date();
                if (
                    day === today.getDate() &&
                    month === today.getMonth() &&
                    year === today.getFullYear()
                ) {
                    dayElement.classList.add("today");
                }

                // Display the day number
                const dateNumber = document.createElement("div");
                dateNumber.textContent = day;
                dayElement.appendChild(dateNumber);

                // Find events occurring on this date
                const dayEvents = events.filter(event =>
                    event.date === dateString
                );

                // Make the date selectable
                dayElement.addEventListener("click", () => {
                    displaySelectedDate(dateString, dayEvents, dayElement);
                });

                // Display each event
                dayEvents.forEach(event => {
                    const eventElement = document.createElement("div");

                    eventElement.classList.add("calendar-event");
                    eventElement.classList.add(`${event.type}-event`);

                    // Store the event name for mobile accessibility and reference
                    eventElement.textContent = event.name;
                    eventElement.title = event.name;

                    dayElement.appendChild(eventElement);
                });

                calendarGrid.appendChild(dayElement);
            }
        }

        // Displays events on a selected date
        function displaySelectedDate(dateString, dayEvents, dayElement) {

            const selectedDateSection =
                document.getElementById("selected-date-section");

            const selectedDateTitle =
                document.getElementById("selected-date-title");

            const selectedDateEvents =
                document.getElementById("selected-date-events");

            // Remove the previous selection
            document.querySelectorAll(".calendar-day.selected")
                .forEach(day => day.classList.remove("selected"));

            // Highlight the newly selected date
            dayElement.classList.add("selected");

            // Format the date for display
            const date = new Date(dateString + "T00:00:00");

            selectedDateTitle.textContent = date.toLocaleDateString(
                "en-US",
                {
                    weekday: "long",
                    month: "long",
                    day: "numeric",
                    year: "numeric"
                }
            );

            // Clear previous event information
            selectedDateEvents.innerHTML = "";

            if (dayEvents.length === 0) {
                selectedDateEvents.textContent =
                    "There are no scheduled events for this date.";
            } else {
                dayEvents.forEach(event => {
                    const eventItem = document.createElement("div");

                    eventItem.classList.add(
                        "selected-date-event",
                        `${event.type}-event`,
                        "mb-2"
                    );

                    // Display the event name
                    const eventName = document.createElement("strong");
                    eventName.textContent = event.name;
                    eventItem.appendChild(eventName);

                    // Display chapel credits
                    if (event.type === "chapel") {
                        const credits = document.createElement("div");
                        credits.classList.add("event-credits");

                        credits.textContent =
                            `${event.credits} ${event.credits === 1 ? "credit" : "credits"}`;

                        eventItem.appendChild(credits);
                    }

                    selectedDateEvents.appendChild(eventItem);
                });
            }

            // Show the selected date section
            selectedDateSection.hidden = false;
        }

        // Calculate and display the current session statistics.
        function updateSessionStats() {

            const daysElement = document.getElementById("days-left");
            const creditsElement = document.getElementById("chapel-credits");
            const sessionElement = document.getElementById("session-name");

            sessionElement.textContent = currentSession.name;

            // Do not calculate until the session dates are provided.
            if (!currentSession.startDate || !currentSession.endDate) {
                daysElement.textContent = "--";
                creditsElement.textContent = "--";
                return;
            }

            // Get today's date in YYYY-MM-DD format.
            const today = new Date();
            const todayString = [
                today.getFullYear(),
                String(today.getMonth() + 1).padStart(2, "0"),
                String(today.getDate()).padStart(2, "0")
            ].join("-");

            // Calculate days remaining in the session.
            const daysLeft = getDaysBetween(
                todayString,
                currentSession.endDate
            );

            daysElement.textContent = daysLeft;

            // Calculate remaining chapel credits.
            const availableCredits = events
                .filter(event =>
                    event.type === "chapel" &&
                    event.date >= todayString &&
                    event.date >= currentSession.startDate &&
                    event.date <= currentSession.endDate
                )
                .reduce((total, event) => total + event.credits, 0);

            creditsElement.textContent = availableCredits;
        }

        // Update the milestone countdowns
        function updateMilestones() {

            const countdowns = document.querySelectorAll(".days-until");

            const today = new Date();
            today.setHours(0, 0, 0, 0);

            countdowns.forEach(countdown => {

                const eventDate = new Date(countdown.dataset.date + "T00:00:00");

                const difference = eventDate - today;
                const daysLeft = Math.ceil(difference / (1000 * 60 * 60 * 24));

                if (daysLeft > 0) {
                    countdown.textContent = daysLeft;
                } else if (daysLeft === 0) {
                    countdown.textContent = "Today!";
                } else {
                    countdown.textContent = "Passed";
                }
            });
        }

        // Move to the previous month
        previousButton.addEventListener("click", function () {
            currentDate.setMonth(currentDate.getMonth() - 1);
            displayCalendar();
        });

        // Move to the next month
        nextButton.addEventListener("click", function () {
            currentDate.setMonth(currentDate.getMonth() + 1);
            displayCalendar();
        });

        // Display the calendar when the page loads, update session stats, and milestones
        displayCalendar();
        updateUpcomingDates();
        updateSessionStats();
        updateMilestones();
    }
    // Initialize the campus map
    const mapElement = document.getElementById("campus-map");

    if (mapElement) {

        // Approximate center of campus
        const campusLocation = [41.225912, -85.813395];

        const map = L.map("campus-map").setView(campusLocation, 16);

        // Load map tiles from OpenStreetMap
        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        }).addTo(map);

        // Add a marker for school
        L.marker(campusLocation)
            .addTo(map)
            .bindPopup("<b>Grace College</b><br>Winona Lake, Indiana");
    }

    // Retrieve current weather
    async function getWeather() {

        const weatherElement = document.getElementById("weather");

        if (!weatherElement) {
            return;
        }

        const latitude = 41.225912;
        const longitude = -85.813395;

        const url = "https://api.open-meteo.com/v1/forecast?latitude=41.225912&longitude=-85.813395&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&temperature_unit=fahrenheit&wind_speed_unit=mph&timezone=America%2FIndiana%2FIndianapolis";
        try {
            const response = await fetch(url);

            if (!response.ok) {
                throw new Error(`Weather request failed: ${response.status}`);
            }

            const data = await response.json();

            console.log("Weather API response:", data);
            const weather = data.current;

            // Convert weather codes into descriptions
            const weatherDescriptions = {
                0: "Clear sky",
                1: "Mainly clear",
                2: "Partly cloudy",
                3: "Overcast",
                45: "Foggy",
                48: "Rime fog",
                51: "Light drizzle",
                53: "Moderate drizzle",
                55: "Heavy drizzle",
                61: "Light rain",
                63: "Moderate rain",
                65: "Heavy rain",
                71: "Light snow",
                73: "Moderate snow",
                75: "Heavy snow",
                80: "Rain showers",
                81: "Moderate rain showers",
                82: "Heavy rain showers",
                95: "Thunderstorm"
            };

            const description =
                weatherDescriptions[weather.weather_code] || "Unknown conditions";

            // Display the weather information
            weatherElement.innerHTML = `
                <p class="weather-temperature">
                    ${weather.temperature_2m}°F
                </p>
                <h3 class="h5">${description}</h3>
                <p>Feels like: ${weather.apparent_temperature}°F</p>
                <p>Humidity: ${weather.relative_humidity_2m}%</p>
                <p>Wind speed: ${weather.wind_speed_10m} mph</p>
                <small class="text-muted">
                    Updated: ${weather.time.replace("T", " ")}
                </small>
            `;

        } catch (error) {
            weatherElement.innerHTML =
                "<p>Weather information is currently unavailable.</p>";

            console.error("Weather error:", error);
        }
    }
    
    // Display the weather when the page loads
    getWeather();
});