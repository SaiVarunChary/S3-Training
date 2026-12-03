let trains=[
    { trainNo: 1, trainName: "Rajadhani", start: "Hyderabad", destination: "delhi", slFare: 700, seats: 30, acFare: 2500, },
    { trainNo: 2, trainName : "Chennai Express", start : "Chennai", destination: "Hyderabad", slFare:400, acFare:1000, seats : 50},
    { trainNo: 3, trainName : "Chennai Express", start : "Chennai", destination: "Hyderabad", slFare:400, acFare:150,seats : 80}
]

const source = document.querySelector('#source');
const  destination = document.querySelector('#destination');
const  passenger = document.querySelector('#pass');
const  searchMessage = document.querySelector('#searchMessage');

let sourcevalue;
let destinationvalue; 
let passvalue; 

function trainAvailabilty(){
    sourcevalue = source.value;
    destinationvalue = destination.value;
    passvalue = Number(passenger.value);

    if ( sourcevalue === "" || destinationvalue === ""){
        searchMessage.textContent = "please enter search and destination stations correctly.";
        searchMessage.className= "message error";
        return;
    }
    else if ( sourcevalue === destinationvalue){
        searchMessage.textContent = 'both destination and source station same';
        searchMessage.className = "message error";
        return;
    }
    else if (
        !Number.isInteger(passvalue) ||
        passvalue < 1 ||
        passvalue> 6
    ){
        searchMessage.textContent = "Enter passengers between 1 and 6";
        searchMessage.className = "message error";
        return;
    }
    let searchResults = trains.filter((train) =>
        train.start.toLowerCase() === sourcevalue.toLowerCase()  && 
        train.destination.toLowerCase() === destinationvalue.toLowerCase()
    );
    if (searchResults.length ===0 ){
        searchMessage.textContent = "Select correctly";
        searchMessage.className ="message error";
        return;
    }
    
    let trainResults = document.querySelector('#trainResults');

    let result = trains.find()
    
}