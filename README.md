# Campus Life

Campus Life is a small, responsive web app that brings useful campus information
together in one place. It helps Grace College students check important academic
and chapel dates, see campus weather and a map, and browse local student discounts
and Flex dollar locations.

## Technologies

- HTML, CSS, Bootstrap and JavaScript
- Leaflet with OpenStreetMap tiles for the campus map
- Open-Meteo API for current weather

## Features

- **Home:** Overview and links to the calendar, map, and discounts pages.
- **Academic calendar:** Browse months with the previous and next buttons.
  Calendar events are marked by type, and the page shows the current session,
  remaining chapel credits, and countdowns to upcoming milestones.
  Click a day to see the event(s) on that day. For chapel events, this also shows how many chapel credits the event is worth.
- **Campus map and weather:** View the campus location on an interactive map
  and see current weather conditions for the campus area.
- **Student discounts:** Browse local offers grouped by discount percentage,
  special policies, and locations accepting Flex dollars.
- **Responsive layout:** Pages adapt to smaller screens using Bootstrap and
  custom CSS.

Use the navigation bar or the cards on the home page to open a section. On the
calendar page, use **Previous** and **Next** to change the displayed month. The
map can be panned and zoomed; on touch devices, use normal map gestures.

## Setup

This is a static website; it has no build step or package installation.

1. Clone or download this repository.
2. in Visual Studio Code, press the Live Server button in the bottom right.

3. Open [http://localhost:8000](http://localhost:8000) in a browser.

## Deployment

The site can be deployed to any static web host:

1. Publish the repository's root directory, keeping `index.html`, the other
   HTML pages, `css/`, `js/`, and `images/` together.
2. For GitHub Pages, open the repository's **Settings → Pages**, choose the
   deployment branch and the repository root (`/`) as the source, then save.
3. Open the published URL and verify that the pages, map tiles, and weather
   request load. Those externally hosted services require an internet connection.

## Future improvements

- Load academic and chapel events from a maintained data source instead of
  hard-coding them in JavaScript.
- Add weather loading/error states with a retry option and configurable units.
- Make discount listings easier to update, including offer details and
  expiration dates.
