
// Wait until the HTML document has loaded.
document.addEventListener("DOMContentLoaded", function () {

    console.log("Campus Life application loaded!");

    // Example event-driven interaction.
    const pageTitle = document.querySelector("h1");

    if (pageTitle) {
        pageTitle.addEventListener("click", function () {
            console.log("Page title clicked!");
        });
    }

});
