document.getElementById("soilForm").addEventListener("submit", function(e){

e.preventDefault();

let ph = parseFloat(document.getElementById("ph").value);
let moisture = parseFloat(document.getElementById("moisture").value);
let soilTemp = parseFloat(document.getElementById("soilTemp").value);
let airTemp = parseFloat(document.getElementById("airTemp").value);
let humidity = parseFloat(document.getElementById("humidity").value);

let soilStatus = "";
let crop = "";
let fertilizer = "";
let water = "";

/* Soil pH analysis */

if(ph < 5.5){
soilStatus = "Soil is Acidic";
fertilizer = "Add Lime to balance soil pH";
}
else if(ph <= 7.5){
soilStatus = "Soil pH is Ideal";
fertilizer = "Use Organic Compost";
}
else{
soilStatus = "Soil is Alkaline";
fertilizer = "Add Gypsum";
}

/* Moisture Advice */

if(moisture < 40){
water = "Soil Dry → Irrigation Required";
}
else if(moisture <= 60){
water = "Moisture Level Ideal";
}
else{
water = "Soil Too Wet → Reduce Watering";
}

 
if(ph >= 5.5 && ph <= 7 && soilTemp >= 20 && soilTemp <= 30){
crop = "Recommended Crop: Rice 🌾";
}
else if(ph >= 6 && ph <= 7.5){
crop = "Recommended Crop: Wheat 🌾";
}
else{
crop = "Recommended Crop: Cotton 🌿";
}


document.getElementById("soilStatus").innerText =
"Soil Condition: " + soilStatus;

document.getElementById("cropSuggestion").innerText =
crop;

document.getElementById("fertilizerAdvice").innerText =
"Fertilizer Advice: " + fertilizer;

document.getElementById("waterAdvice").innerText =
"Water Management: " + water;

});