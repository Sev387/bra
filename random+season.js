let randomizer = Math.floor(Math.random() * 4);

if (randomizer === 0) {
    console.log("A cetain victory");
} else if (randomizer === 1) {
    console.log("Not so certain victoy");
 } else if (randomizer === 2) {
    console.log("An unasy victory");
} else {
    console.log("Your fate is unclear,chosen undead");
 }


// challenge: checkSeason

function checkSeason(month) {
    month = month.toLowerCase();

    if (["december", "january", "february"].includes(month)) {
        return "Winter";
    } else if (["march", "april", "may"].includes(month)) {
        return "Spring";
    } else if (["june", "july", "august"].includes(month)) {
        return "Summer";
    } else if (["september", "october", "november"].includes(month)) {
        return "Autumn";
    } else {
        return "Unknown month!";
    }
}
