
// Wait until the HTML document has loaded.
document.addEventListener("DOMContentLoaded", function () {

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

        // Get the current year and month
        const year = currentDate.getFullYear();
        const month = currentDate.getMonth();

        // Display the month and year in the heading
        const monthName = currentDate.toLocaleString("default", {
            month: "long"
        });

        calendarMonth.textContent = `${monthName} ${year}`;

        // Find the first day of the month and number of days
        const firstDay = new Date(year, month, 1).getDay();
        const daysInMonth = new Date(year, month + 1, 0).getDate();

        // Clear the previous calendar dates
        // Keep the weekday headings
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

        // Add each day of the month
        for (let day = 1; day <= daysInMonth; day++) {

            const dayElement = document.createElement("div");
            dayElement.classList.add("calendar-day");

            // Check whether this date is today
            const isToday =
                day === new Date().getDate() &&
                month === new Date().getMonth() &&
                year === new Date().getFullYear();

            if (isToday) {
                dayElement.classList.add("today");
            }

            // Display the day number
            dayElement.textContent = day;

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