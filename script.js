var scannerInterval = null; // Animation control
var currentIndex = 0; // now light index
var direction = 1;

// lights colors
var colors = ["#3d0000", "#3d0000", "#3d0000", "#3d0000", "#3d0000", "#3d0000", "#3d0000"];
var redShades = ["#ff9999", "#ff5555", "#ff0000", "#ff5555", "#ff9999"];

function moveScanner() {
    var lights = $(".light");

    // reset the all lights
    lights.css({
        "background-color": "white",
        "box-shadow": "none"
    });

    // Center light=
    $(lights[currentIndex]).css({
        "background-color": "#ff0000",
        "box-shadow": "0 0 20px #ff0000"
    });

    // Tail light 
    if (currentIndex - direction >= 0 && currentIndex - direction < 7) {
        $(lights[currentIndex - direction]).css({
            "background-color": "#ff8888",
            "box-shadow": "0 0 10px #ff8888"
        });
    }

    // derection change
    if (currentIndex === 6) direction = -1;
    if (currentIndex === 0) direction = 1;

    currentIndex += direction;
}

// Start Button function
$("#btn-start").click(function () {
    if (scannerInterval === null) {
        scannerInterval = setInterval(moveScanner, 100);
        $("#scanner-sound")[0].play(); // play the sound
    }
});

// Stop Button function
$("#btn-stop").click(function () {
    clearInterval(scannerInterval);
    scannerInterval = null;
    $("#scanner-sound")[0].pause(); // pause the sound
});