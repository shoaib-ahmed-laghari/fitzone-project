
function newfunc() {
    alert("Your message was not delivered. Please contact us on WhatsApp or call.");
}

AOS.init({ duration: 1000, once: true });

function calculateBMI() {
    let h = document.getElementById("height").value / 100;
    let w = document.getElementById("weight").value;
    if (h > 0 && w > 0) {
        let bmi = (w / (h * h)).toFixed(1);
        let category = "";
        if (bmi < 18.5) category = "Underweight";
        else if (bmi < 25) category = "Normal Weight";
        else if (bmi < 30) category = "Overweight";
        else category = "Obese";
        document.getElementById("result").innerHTML = "BMI: " + bmi + " (" + category + ")";
    } else {
        alert("Please enter valid height and weight");
    }
}