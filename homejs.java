document.addEventListener('DOMContentLoaded', function () {
    const locationInput = document.querySelector('#location');
    const pickupDateInput = document.querySelector('#pickup-date');
    const returnDateInput = document.querySelector('#return-date');
    const submitButton = document.querySelector('.btn');

    submitButton.addEventListener('click', function (event) {
        event.preventDefault();

        const locationValue = locationInput.value;
        const pickupDateValue = pickupDateInput.value;
        const returnDateValue = returnDateInput.value;

        // You can perform actions based on the input values
        console.log('Location:', locationValue);
        console.log('Pick-up Date:', pickupDateValue);
        console.log('Return Date:', returnDateValue);

        // For example, you could redirect to a search results page:
        // window.location.href = `search-results.html?location=${locationValue}&pickup=${pickupDateValue}&return=${returnDateValue}`;
    });

    // Additional JavaScript code can go here for other functionalities.
    // For example, you can add an event listener for the menu icon.
    const menuIcon = document.getElementById('menu-icon');
    const navbar = document.querySelector('.navbar');

    menuIcon.addEventListener('click', function () {
        navbar.classList.toggle('active');
    });
});
