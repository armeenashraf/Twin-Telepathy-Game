let color = ['Blue', 'Pink', 'Orange', 'Purple', 'Brown', 'Black', 'White', 'Green', 'Skyblue', 'Beige', 'Bisque'];

let food = ['Biryani', 'Nihari', 'Seek kabab', 'Pizza', 'Burger', 'Pasta', 'Sphagetti', 'Sandwich', 'Pulao', 'Chicken tikka', 'Aloo Kabab'];

let animals = ['Panda', 'Bear', 'Lion', 'Tiger', 'Elephant', 'Hippopotamus', 'Dog', 'Cat', 'Deer', 'Rabbit', 'Zebra', 'Giraffe', 'Rat'];

let randomColor = color[Math.floor(Math.random() * color.length)];
let randomFood = food[Math.floor(Math.random() * food.length)];
let randomAnimal = animals[Math.floor(Math.random() * animals.length)];

let choices = [randomColor, randomFood, randomAnimal];

let currentRound = 0;
let correctGuess = 0;

let guess = document.getElementById("guess");
guess.textContent = correctGuess;

let text = document.getElementById("text");
let gameStarted = false;
let guessed = false;
function generate() {
   
    guessed = false;
    gameStarted = true;
 
    document.getElementById("guessBtn").disabled = false;
    currentRound = Math.floor(Math.random() * 3);

    if (currentRound === 0) {
        text.textContent = "Guess the color and become a twin with your device";
    }
    else if (currentRound === 1) {
        text.textContent = "Guess the food and become a twin with your device";
    }
    else {
        text.textContent = "Guess the animal and become a twin with your device";
    }

    document.getElementById("input").value = "";
}

if(generate.ok){
    generate.disabled= false
}
function answer() {
    if (!gameStarted) {
        swal({
            title: "Generate First!",
            text: "Please click the Generate button first.",
            icon: "warning"
        });
        return;
    }
    guessed = true;
    let user_input = document.getElementById("input").value.trim();
    let computer_guess = choices[currentRound];
    if (user_input.toLowerCase() === computer_guess.toLowerCase()) {
        correctGuess++;
        guess.textContent = correctGuess;
        swal({
            title: "Congratulations! Your device is your twin ❤️",
            icon: "success"
        });
    } else {
        swal({
            title: "Sorry Twin! 😔",
            text: "Your device guessed this: " + computer_guess,
            icon: "error"
        });
    }
    document.getElementById("guessBtn").disabled = true;
}

