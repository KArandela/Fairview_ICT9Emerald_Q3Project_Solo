// JavaScript variables for fare calculation
var baseRate = 50;
var discountRate = 0.20;
var pickupLocation;
var destination;
var distance;
var ratePerKm;
var hasDiscount;
var totalFare;
var subtotal;
var discountAmount;

// Station data with positions
var stations = {
    // Line 1 stations (Roosevelt to Baclaran)
    'Roosevelt': { line: 1, position: 0 },
    'Balintawak': { line: 1, position: 1 },
    'Monumento': { line: 1, position: 2 },
    '5th Avenue': { line: 1, position: 3 },
    'R. Papa': { line: 1, position: 4 },
    'Abad Santos': { line: 1, position: 5 },
    'Blumentritt': { line: 1, position: 6 },
    'Tayuman': { line: 1, position: 7 },
    'Bambang': { line: 1, position: 8 },
    'Doroteo Jose': { line: 1, position: 9 },
    'Carriedo': { line: 1, position: 10 },
    'Central Terminal': { line: 1, position: 11 },
    'United Nations': { line: 1, position: 12 },
    'Pedro Gil': { line: 1, position: 13 },
    'Quirino': { line: 1, position: 14 },
    'Vito Cruz': { line: 1, position: 15 },
    'Gil Puyat': { line: 1, position: 16 },
    'Libertad': { line: 1, position: 17 },
    'EDSA': { line: 1, position: 18 },
    'Baclaran': { line: 1, position: 19 },
    
    // Line 2 stations (Santolan to Recto)
    'Santolan-L2': { line: 2, position: 0 },
    'Katipunan': { line: 2, position: 1 },
    'Anonas': { line: 2, position: 2 },
    'Araneta Center-Cubao-L2': { line: 2, position: 3 },
    'Betty Go-Belmonte': { line: 2, position: 4 },
    'Gilmore': { line: 2, position: 5 },
    'J. Ruiz': { line: 2, position: 6 },
    'V. Mapa': { line: 2, position: 7 },
    'Pureza': { line: 2, position: 8 },
    'Legarda': { line: 2, position: 9 },
    'Recto': { line: 2, position: 10 },
    
    // Line 3 stations (North Avenue to Taft Avenue)
    'North Avenue': { line: 3, position: 0 },
    'Quezon Avenue': { line: 3, position: 1 },
    'Kamuning': { line: 3, position: 2 },
    'Araneta Center-Cubao-L3': { line: 3, position: 3 },
    'Santolan-Annapolis': { line: 3, position: 4 },
    'Ortigas': { line: 3, position: 5 },
    'Shaw Boulevard': { line: 3, position: 6 },
    'Boni': { line: 3, position: 7 },
    'Guadalupe': { line: 3, position: 8 },
    'Buendia': { line: 3, position: 9 },
    'Ayala': { line: 3, position: 10 },
    'Magallanes': { line: 3, position: 11 },
    'Taft Avenue': { line: 3, position: 12 }
};

// Function to update distance and rate based on selected stations
function updateDistanceAndRate() {
    pickupLocation = document.getElementById('pickup').value;
    destination = document.getElementById('destination').value;
    
    if (!pickupLocation || !destination) {
        document.getElementById('distance').value = '';
        document.getElementById('rate').value = '';
        return;
    }
    
    var pickupStation = stations[pickupLocation];
    var destinationStation = stations[destination];
    
    if (pickupStation.line === destinationStation.line) {
        // Same line - calculate distance based on station positions
        distance = Math.abs(pickupStation.position - destinationStation.position) * 1.2; // 1.2km per station
    } else {
        // Different lines - calculate transfer distance
        distance = Math.abs(pickupStation.position - destinationStation.position) * 1.5; // 1.5km per station for transfers
    }
    
    // Calculate rate based on distance
    if (distance <= 5) {
        ratePerKm = 15;
    } else if (distance <= 10) {
        ratePerKm = 12;
    } else {
        ratePerKm = 10;
    }
    
    // Update the form fields
    document.getElementById('distance').value = distance.toFixed(1);
    document.getElementById('rate').value = ratePerKm.toFixed(2);
}

// Function to calculate fare
function calculateFare() {
    pickupLocation = document.getElementById('pickup').value;
    destination = document.getElementById('destination').value;
    distance = parseFloat(document.getElementById('distance').value);
    ratePerKm = parseFloat(document.getElementById('rate').value);
    hasDiscount = document.getElementById('discount').checked;
    
    if (!pickupLocation || !destination || !distance || !ratePerKm) {
        alert('Please select pickup and destination stations to calculate fare.');
        return;
    }
    
    subtotal = (distance * ratePerKm) + baseRate;
    
    if (hasDiscount) {
        discountAmount = subtotal * discountRate;
        totalFare = subtotal - discountAmount;
    } else {
        discountAmount = 0;
        totalFare = subtotal;
    }
    
    totalFare = Math.round(totalFare * 100) / 100;
    discountAmount = Math.round(discountAmount * 100) / 100;
    subtotal = Math.round(subtotal * 100) / 100;
    
    displayFareResult();
}

// Function to display fare calculation result
function displayFareResult() {
    var resultDiv = document.getElementById('fareResult');
    var totalFareSpan = document.getElementById('totalFare');
    var breakdownP = document.getElementById('fareBreakdown');
    
    var breakdown = '';
    breakdown += 'Base Rate: Php ' + baseRate.toFixed(2) + '<br>';
    breakdown += 'Distance (' + distance.toFixed(1) + ' km × Php ' + ratePerKm.toFixed(2) + '): Php ' + (distance * ratePerKm).toFixed(2) + '<br>';
    breakdown += 'Subtotal: Php ' + subtotal.toFixed(2) + '<br>';
    
    if (hasDiscount) {
        breakdown += 'Discount (20%): -Php ' + discountAmount.toFixed(2) + '<br>';
    }
    
    totalFareSpan.innerHTML = 'Php ' + totalFare.toFixed(2);
    breakdownP.innerHTML = breakdown;
    
    resultDiv.style.display = 'block';
}

// Function to validate email
function validateEmail(email) {
    var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Function to validate phone number
function validatePhone(phone) {
    var phoneRegex = /^[\d\s\-\+\(\)]+$/;
    return phoneRegex.test(phone) && phone.length >= 10;
}