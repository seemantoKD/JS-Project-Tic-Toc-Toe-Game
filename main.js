let btnRef = document.querySelectorAll('.button-option');
let popupRef = document.querySelector('.popup');
let newGameBtn = document.querySelector('#new-game');
let restart = document.querySelector('#restart');
let msgRef = document.querySelector('#message');

// winning pattern array
let winningPattern = [
    [0, 1, 2],
    [0, 3, 6],
    [2, 5, 8],
    [6, 7, 8],
    [3, 4, 5],
    [1, 4, 7],
    [0, 4, 8],
    [2, 4, 6]
];

// player 'X' plays first
let xTurn = true;
let count = 0;

// Disable all buttons
const disableButtons = () => {
    btnRef.forEach((element) => (element.disabled = true));
    // enable popup
    popupRef.classList.remove('hide');
};

// Enable all buttons (For New Game and Restart)
const enableButtons = () => {
    btnRef.forEach(element => {
        element.innerText = '';
        element.disabled = false;
    });
    // disable popup
    popupRef.classList.add('hide');
};

// this function is executed when a player wins
const winFunction = (letter) => {
    disableButtons();
    if (letter == 'X') {
        msgRef.innerHTML = "&#x1F389; <br> 'X' Wins";
    } else {
        msgRef.innerHTML = "&#x1F389; <br> 'O' Wins";
    }
};

// Function for draw
const drawFunction = () => {
    disableButtons();
    msgRef.innerHTML = "&#x1F60E; <br> it's a Draw";
}

// New Game
newGameBtn.addEventListener('click', () => {
    count = 0;
    enableButtons();
});

restart.addEventListener('click', () => {
    count = 0;
    enableButtons();
});

// win logic
const winChecker = () => {
    // loop through all win patterns
    for (let i of winningPattern) {
        let [element1, element2, element3] = [
            btnRef[i[0]].innerText,
            btnRef[i[1]].innerText,
            btnRef[i[2]].innerText
        ];
        // check if elements are filled
        if (element1 != '' && element2 != '' && element3 != '') {
            if (element1 == element2 && element2 == element3) {
                winFunction(element1);
            }
        }
    }
};

// Display X/0
btnRef.forEach((element) => {
    element.addEventListener('click', () => {
        if (xTurn) {
            xTurn = false;
            element.innerText = 'X';
            element.disabled = true;
        }
        else {
            xTurn = true;
            element.innerText = 'O';
            element.disabled = true;
        }

        count++;

        // check for win on every click
        winChecker();

        if (count == 9) {
            drawFunction();
        }
    })
});

// Enable Buttons and disable popup on page load
window.onload = enableButtons;