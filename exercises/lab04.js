let count = 0;

let buttonCreature = {
    name: "Boopen",
    species: "robot",
    favoriteFood: "boops",
    moods: ["grumpy", "hangry", "reflective", "excited", "flustered", "intrigued"]
};

    $("#needy-button").click(function() {

        count = count + 1;
        let arrayPosition = count - 1;
        let currentMood = buttonCreature.moods[arrayPosition];
        let message = "<p>I feel " + currentMood + " a lot.</p>";
        $("#output").html(message); 

        console.log(count);
        console.log(arrayPosition);
        console.log(currentMood);

    });


