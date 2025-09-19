

let message = "There is no war in Ba Sing se";

// split message by spaces and filter out any empty strings
let words = message.split(" ").filter(word => word.length > 0);

let wordCount = words.length;

console.log("The message contains " + wordCount + " words.");




let countries = ['China','Japan','South Korea','Vietnam','Malaysia'];
let capital   = ['Beijing','Tokyo','Seoul','Hanoï','Kuala Lumpur'];

for (let i = 0; i < countries.length; i++) {
    console.log("Your country : " + countries[i] + " has the capital named : " + capital[i] + ".");
}


