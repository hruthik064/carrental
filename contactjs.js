document.addEventListener("DOMContentLoaded", function () {
    // Get the form element
    var contactForm = document.querySelector(".contact-form form");

    // Add a submit event listener to the form
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault(); // Prevent the default form submission

        // Display the success message
        alert("Message sent successfully!");

        // Optionally, you can reset the form fields
        contactForm.reset();
    });
});