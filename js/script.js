
// Wait until the HTML document has loaded.
document.addEventListener("DOMContentLoaded", function () {

    // Example calendar events
    const events = [
        {
            date: "2026-11-20",
            name: "Example Academic Event",
            type: "academic",
            credits: 0
        },
        {
            date: "2026-11-24",
            name: "Example Chapel",
            type: "chapel",
            credits: 1
        },
        {
            date: "2026-11-27",
            name: "Example Day of Worship",
            type: "chapel",
            credits: 3
        }
    ];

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

    // Display the calendar when the page loads
    displayCalendar();

});