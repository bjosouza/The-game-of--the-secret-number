let listRamdonNumber = []
let limitNumber = 10;
let secretNumber = generateRandomNumber(); 
let attempts = 1;

function displayTextOnScreen(tag, text) {
    let field = document.querySelector(tag);
    field.innerHTML = text; 
    responsiveVoice.speak(text, 'UK English Male', {rate:0.75});
}

function displayInitialMessage() {
    displayTextOnScreen('h1', 'The Game of the secrect number');
    displayTextOnScreen('p', 'Choose a number between 1 and 10');
}

displayInitialMessage();
function verificarChute() {
    let chute = document.querySelector('input').value;

    if (chute == secretNumber) {
        displayTextOnScreen('h1', 'Well done!');
        let attemptWord = attempts > 1 ? 'attempts' : 'attempt';
        let attemptWords = `You got the secret number with ${attempts} ${attemptWord}!`;
        displayTextOnScreen('p', attemptWords);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
        if (chute > secretNumber) {
            displayTextOnScreen('p', 'The secret number is lesser');
        } else { 
            displayTextOnScreen('p', 'The secret number is greater');
        }
        attempts++;
        cleanField();
    }
}


function generateRandomNumber() { 
    let chosenNumber = parseInt(Math.random() * 10 + 1);
     if (listRamdonNumber.includes(chosenNumber)) {
        return generateRandomNumber();
    } else {
        listRamdonNumber.push(chosenNumber);
        console.log(listRamdonNumber)
        return chosenNumber;
    }    

}
    
function cleanField (){
    chute = document.querySelector('input');
    chute.value = '';
}

function reiniciarJogo() {
    secretNumber = generateRandomNumber();
    cleanField();
    attempts = 1;
    displayInitialMessage();
    document.getElementById('reiniciar').setAttribute('disabled', true)

}