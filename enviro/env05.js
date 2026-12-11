let environmentTitle = "Soft Dreamy Portal";

let environmentElements = ["warmth", "clouds", "pastels", "nature"];
let count = 0;

let mainEntity = {
    name: "minion",
    type: "dreamy",
    mood: "peaceful",
    isMoving: false,
    favoriteElement: environmentElements[1]
};


let buttonCreature = {
    name: "Information",
    favoriteFood: "clicks",
    info: [
        "Rainbow Dash flies through the sky monitoring the clouds!",
        "Stuart the Minion meditates and reflects",
        "The trees sway with the wind"
    ]
};


let secondButtonCreature = {
    name: "Doing",
    favoriteFood: "clicks",
    info: [
        "You can meditate with Stuart and learn breathing exercises!",
        "Take a ride through the sky with Rainbow Dash!",
        "Lay in the grass and feel the sun on your skin!"
    ]
};

$("#aboutme-button").click(function() {

    let arrayPosition = count;
    let currentInfo = buttonCreature.info[arrayPosition];

    let message = "<p>Here's some info about what's going on: "
         + currentInfo + " Hope this helps!</p>";

    $("#output").html(message);

    count = count + 1;

    if (count >= buttonCreature.info.length) {
        count = 0;
    }

    
    console.log(currentInfo);

    

});


$("#secondary-button").click(function() {

    let arrayPosition = count;
    let currentInfo = secondButtonCreature.info[arrayPosition];

    let message = "<p>What can you do here? "
         + currentInfo + " Hope this helps!</p>";

    $("#output").html(message);

    count = count + 1;

    if (count >= secondButtonCreature.info.length) {
        count = 0;
    }

    console.log(currentInfo);

});


$("#change-background").click(function() {

    $("body").css("background-image", "url('nighttime.jpeg')");

});

let backgroundChanged = false;

$("#change-background").click(function() {

    if (backgroundChanged == false) {

        $("body").css("background-image", "url(stevenuniverseclouds.jpg)");
        backgroundChanged = true;

    } else {

        $("body").css("background-image", "url('nighttime.jpeg')");
        backgroundChanged = false;

    }

});

// Rainbow Dash following

let rainbowFollowing = false;

// Click Rainbow Dash
$("#rainbowdash").on("click", function() {

    rainbowFollowing = !rainbowFollowing;

    console.log("Rainbow Dash clicked!");

});

// Follow the mouse
$(document).on("mousemove", function(event) {

    if (rainbowFollowing == true) {

        $("#rainbowdash").css({
            left: (event.clientX - 50) + "px",
            top: (event.clientY - 50) + "px"
        });

    }

});