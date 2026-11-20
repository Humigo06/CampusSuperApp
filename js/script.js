
// Wait until the HTML document has loaded.
document.addEventListener("DOMContentLoaded", function () {

    // Example calendar events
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
            credits: 1
        },
        {
            date: "2026-11-25",
            name: "Thanksgiving Break",
            type: "academic",
            credits: 0
        },
        {
            date: "2026-11-26",
            name: "Thanksgiving Break",
            type: "academic",
            credits: 0
        },
        {
            date: "2026-11-27",
            name: "Thanksgiving Break",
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
            date: "2027-01-12",
            name: "First Day of Spring A",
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

    // Calendar elements
    const calendarGrid = document.getElementById("calendar-grid");
    const calendarMonth = document.getElementById("calendar-month");
    const previousButton = document.getElementById("previous-month");
    const nextButton = document.getElementById("next-month");

    // Only run this code on the calendar page
    if (!calendarGrid) {
        return;
    }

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

            // Display each event
            dayEvents.forEach(event => {
                const eventElement = document.createElement("div");

                eventElement.classList.add("calendar-event");
                eventElement.classList.add(`${event.type}-event`);

                eventElement.textContent = event.name;

                dayElement.appendChild(eventElement);
            });

            calendarGrid.appendChild(dayElement);
        }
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

    // Display the calendar when the page loads and update session stats
    displayCalendar();
    updateSessionStats();
    updateMilestones();
});