var number;
var attempts = 0;
var difficulty = 0;
function guessNumber(level) { 
    while ( level === 0) {
        document.getElementById("result").innerHTML= "please select a difficulty level";
        return false;
    }
    
     if ((number === undefined ||  difficulty !== level) ) 
        {
        number = Math.floor(Math.random() * 100) + 1;
        attempts = 0;
        difficulty = level;
        document.getElementById("result").innerHTML= "new game started! enter your guess";
        return "";
    }

    var guess = parseInt(document.getElementById("guess").value);

    if ( isNaN(guess) || guess < 1 || guess > 100) {
        document.getElementById("result").innerHTML ="please enter a number between 1 and 100";
            return false;
    }
    attempts++;


    if (guess === number) {
        document.getElementById("result").innerHTML= "congratulations you guessed the number!";
    
        number = undefined;
    } 
    else if (guess < number) {
        document.getElementById("result").innerHTML= "your guess is too low try again " +(difficulty - attempts) +" trys left ";
    } 
    else {
        document.getElementById("result").innerHTML = "your guess is too high try again " +(difficulty - attempts)+ " trys left ";
    }

    if (number !== undefined && attempts === difficulty) {
        document.getElementById("result").innerHTML ="you have used all your attempts the number was " + number;
        number = undefined;
    }

    document.getElementById("guess").value ="";
}
