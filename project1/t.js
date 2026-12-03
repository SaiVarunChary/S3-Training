
// Sample Train Data

const trains = [
    {
        trainNo: 1,
        trainname: "Rajadhani Express",
        start: "hyderabad",
        destination: "delhi",
        slFare: 700,
        acFare: 2500,
        seats: 30
    },
    {
        trainNo: 2,
        trainname: "Super Fast Express",
        start: "hyderabad",
        destination: "delhi",
        slFare: 500,
        acFare: 1500,
        seats: 50
    },
    {
        trainNo: 3,
        trainname: "Charminar Express",
        start: "hyderabad",
        destination: "chennai",
        slFare: 600,
        acFare: 1800,
        seats: 40
    },
    {
        trainNo: 4,
        trainname: "Krishna Express",
        start: "guntur",
        destination: "hyderabad",
        slFare: 400,
        acFare: 1200,
        seats: 25
    }
];


// Global Variables

const bookings = [];

let searchResults = [];
let currentPassengers = 1;


// HTML Elements

const sourceInput = document.getElementById("source");
const destinationInput = document.getElementById("destination");
const passengerInput = document.getElementById("passengers");

const searchBtn = document.getElementById("searchBtn");
const trainResults = document.getElementById("trainResults");
const searchMessage = document.getElementById("searchMessage");

const bookingSection = document.getElementById("bookingSection");
const bookingMessage = document.getElementById("bookingMessage");

const cancelPnr = document.getElementById("cancelPnr");
const cancelBtn = document.getElementById("cancelBtn");
const cancelMessage = document.getElementById("cancelMessage");

const pnrInput = document.getElementById("pnrInput");
const pnrBtn = document.getElementById("pnrBtn");
const pnrResult = document.getElementById("pnrResult");


// 1. SEARCH TRAINS

searchBtn.addEventListener("click", function () {

    const source = sourceInput.value.trim().toLowerCase();
    const destination = destinationInput.value.trim().toLowerCase();

    const passengers = Number(passengerInput.value);

    searchMessage.textContent = "";
    trainResults.innerHTML = "";

    bookingSection.hidden = true;

    if (source === "" || destination === "") {
        searchMessage.textContent = "Please enter source and destination.";
        searchMessage.className = "message error";
        return;
    }

    if (source === destination) {
        searchMessage.textContent = "Source and destination cannot be the same.";
        searchMessage.className = "message error";
        return;
    }

    if (!Number.isInteger(passengers) || passengers < 1 || passengers > 6) {
        searchMessage.textContent = "Enter passengers between 1 and 6.";
        searchMessage.className = "message error";
        return;
    }

    currentPassengers = passengers;

    searchResults = trains.filter(function (train) {
        return train.start === source &&
               train.destination === destination;
    });

    if (searchResults.length === 0) {
        trainResults.innerHTML = "<p class='error'>No trains found for this route.</p>";
        return;
    }

    searchMessage.textContent = searchResults.length + " train(s) found!";
    searchMessage.className = "message success";

    displayTrains();

});


// 2. DISPLAY TRAINS

function displayTrains() {

    trainResults.innerHTML = "";

    searchResults.forEach(function (train) {

        const trainCard = document.createElement("div");

        trainCard.className = "train-card";

        const available = train.seats >= currentPassengers;

        trainCard.innerHTML = `
            <h3>${train.trainname}</h3>

            <div class="train-details">
                <p><strong>Train Number:</strong> ${train.trainNo}</p>
                <p><strong>From:</strong> ${train.start}</p>
                <p><strong>To:</strong> ${train.destination}</p>
                <p><strong>Available Seats:</strong> ${train.seats}</p>
            </div>

            <label>Select Class</label>

            <select class="classSelect">
                <option value="Sleeper">Sleeper</option>
                <option value="AC">AC</option>
            </select>

            <p class="fareDisplay muted">Select class to calculate fare.</p>

            <button class="fareBtn" type="button">Calculate Fare</button>
            <button class="bookBtn" type="button" ${available ? "" : "disabled"}>
                Book Ticket
            </button>
        `;

        const classSelect = trainCard.querySelector(".classSelect");
        const fareDisplay = trainCard.querySelector(".fareDisplay");
        const fareBtn = trainCard.querySelector(".fareBtn");
        const bookBtn = trainCard.querySelector(".bookBtn");

        let selectedFare = 0;

        // 3. CALCULATE FARE

        fareBtn.addEventListener("click", function () {

            if (classSelect.value === "Sleeper") {
                selectedFare = train.slFare;
            } else {
                selectedFare = train.acFare;
            }

            const totalFare = selectedFare * currentPassengers;

            fareDisplay.textContent =
                "Total Fare: ₹" + totalFare;

            fareDisplay.className = "fareDisplay message success";

        });


        // Clear old fare when class changes

        classSelect.addEventListener("change", function () {

            selectedFare = 0;

            fareDisplay.textContent = "Please calculate fare again.";
            fareDisplay.className = "fareDisplay muted";

        });


        // 4. BOOK TICKET

        bookBtn.addEventListener("click", function () {

            // Calculate the correct fare at booking time

            if (classSelect.value === "Sleeper") {
                selectedFare = train.slFare;
            } else {
                selectedFare = train.acFare;
            }

            const totalFare = selectedFare * currentPassengers;

            if (train.seats < currentPassengers) {
                alert("Not enough seats available!");
                return;
            }

            const pnr = generatePNR();

            const booking = {
                pnr: pnr,
                trainNo: train.trainNo,
                trainname: train.trainname,
                source: train.start,
                destination: train.destination,
                passengers: currentPassengers,
                travelClass: classSelect.value,
                fare: totalFare,
                status: "Confirmed"
            };

            bookings.push(booking);

            train.seats -= currentPassengers;

            // Display booking confirmation

            bookingSection.hidden = false;

            bookingMessage.innerHTML = `
                <div class="pnr-card">

                    <h3 class="success">Booking Successful!</h3>

                    <p><strong>PNR Number:</strong> ${pnr}</p>

                    <p><strong>Train:</strong> ${train.trainname}</p>

                    <p><strong>Passengers:</strong> ${currentPassengers}</p>

                    <p><strong>Class:</strong> ${classSelect.value}</p>

                    <p><strong>Total Fare:</strong> ₹${totalFare}</p>

                    <p><strong>Status:</strong> Confirmed</p>

                    <button class="copy-btn" id="copyPnrBtn" type="button">
                        Copy PNR
                    </button>

                </div>
            `;

            // 5. COPY PNR

            document.getElementById("copyPnrBtn").addEventListener("click", async function () {

                try {

                    await navigator.clipboard.writeText(pnr);

                    this.textContent = "Copied!";

                } catch (error) {

                    // Fallback for browsers where clipboard access is unavailable

                    const tempInput = document.createElement("input");

                    tempInput.value = pnr;

                    document.body.appendChild(tempInput);

                    tempInput.select();

                    const copied = document.execCommand("copy");

                    tempInput.remove();

                    this.textContent = copied ? "Copied!" : "Copy failed";

                }

            });

            // Refresh train details

            displayTrains();

            window.scrollTo({
                top: bookingSection.offsetTop,
                behavior: "smooth"
            });

        });


        trainResults.appendChild(trainCard);

    });

}


// Generate unique 10-digit PNR

function generatePNR() {

    let pnr;

    do {
        pnr = String(Math.floor(1000000000 + Math.random() * 9000000000));
    }
    while (bookings.some(function (booking) {
        return booking.pnr === pnr;
    }));

    return pnr;
}


// 6. CANCEL TICKET

cancelBtn.addEventListener("click", function () {

    const pnr = cancelPnr.value.trim();

    cancelMessage.textContent = "";

    if (pnr === "") {
        cancelMessage.textContent = "Please enter PNR number.";
        cancelMessage.className = "message error";
        return;
    }

    const booking = bookings.find(function (item) {
        return item.pnr === pnr;
    });

    if (!booking) {
        cancelMessage.textContent = "Invalid PNR number.";
        cancelMessage.className = "message error";
        return;
    }

    if (booking.status === "Cancelled") {
        cancelMessage.textContent = "This ticket is already cancelled.";
        cancelMessage.className = "message error";
        return;
    }

    booking.status = "Cancelled";

    const train = trains.find(function (item) {
        return item.trainNo === booking.trainNo;
    });

    train.seats += booking.passengers;

    cancelMessage.textContent = "Ticket cancelled successfully!";
    cancelMessage.className = "message success";

    if (searchResults.length > 0) {
        displayTrains();
    }

});


// 7. CHECK PNR STATUS

pnrBtn.addEventListener("click", function () {

    const pnr = pnrInput.value.trim();

    pnrResult.innerHTML = "";

    if (pnr === "") {
        pnrResult.innerHTML =
            "<p class='error'>Please enter PNR number.</p>";
        return;
    }

    const booking = bookings.find(function (item) {
        return item.pnr === pnr;
    });

    if (!booking) {
        pnrResult.innerHTML =
            "<p class='error'>PNR not found.</p>";
        return;
    }

    pnrResult.innerHTML = `
        <div class="pnr-card">

            <h3>PNR Details</h3>

            <p><strong>PNR:</strong> ${booking.pnr}</p>

            <p><strong>Train:</strong> ${booking.trainname}</p>

            <p><strong>Train Number:</strong> ${booking.trainNo}</p>

            <p><strong>From:</strong> ${booking.source}</p>

            <p><strong>To:</strong> ${booking.destination}</p>

            <p><strong>Passengers:</strong> ${booking.passengers}</p>

            <p><strong>Class:</strong> ${booking.travelClass}</p>

            <p><strong>Fare:</strong> ₹${booking.fare}</p>

            <p><strong>Status:</strong> ${booking.status}</p>

        </div>
    `;

});
