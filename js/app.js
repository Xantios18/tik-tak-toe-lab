/*-------------------------------- Constants --------------------------------*/

//5) Define the required constants.

const winningCombos = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];



/*---------------------------- Variables (state) ----------------------------*/

//1) Define the required variables used to track the state of the game.

let board = [];

let turn = 'X';

let winner = '';

let tie = false;


/*------------------------ Cached Element References ------------------------*/

//2) Store cached element references.

const squareEls = document.querySelectorAll('.sqr');

const messageEl = document.querySelector('#message');

const resetBtnEl = document.querySelector('#reset')


/*-------------------------------- Functions --------------------------------*/

//4) The state of the game should be rendered to the user.

//7) Create Reset functionality.

resetBtnEl.addEventListener('click', init)

//sets the game to defaults
function init() {
    console.log('initializing');
    board = ['', '', '', '', '', '', '', '', ''];
    turn = 'X';
    winner = false;
    tie = false;
    render()
}

//takes the variables of the game and shows them on the screen
function render() {
    updateBoard();
    updateMessage();
}

//update the board
function updateBoard(){
    //loop through the board array and assign the display value to the square
    board.forEach((value, index) => {
        //assign the value to square
        squareEls[index].textContent = value;                

        //To-do: style the square
    })
    
    
}


function updateMessage() {

    //if winner and tie are false, show who's turn it is
    if(winner === false && tie === false) {
        messageEl.textContent = `${turn}'s Turn`

    //if inner is false and tie is true, show "Tie!"
    } else if(winner === false && tie === true) {
        messageEl.textContent = "It's A Tie!"

    //else show who wins            
    } else {
        messageEl.textContent = 'You Win!'
        
    } 

    

    
}

function handleClick (event) {
    //get index of the square I clicked
    const squareIndex = event.target.id

    //is the board index occupied OR winner is true OR tie
    if(board[squareIndex] !== '' || winner === true || tie === true) {
        //return the function
        return
    }

    //place the piece
    placePiece(squareIndex) 
    
    //check for a winner
    checkForWinner()

    //check for a tie
    checkForTies()

    //switch the turn
    switchPlayerTurn()

    //render
    render()
}

//is there a winner?
function checkForWinner() {
    winningCombos.forEach((winningCombo) => {
        //compare each member of the board 
        //is the first board position blank?
        if(board[winningCombo[0]] !== '' &&
            board[winningCombo[0]] === board[winningCombo[1]] &&
            board[winningCombo[0]] === board[winningCombo[2]]
        ) {
            winner = true
        }
    })
}

//check for ties
function checkForTies() {
    //is there a winner
    if(winner) {
        tie = false
        //no tie
        return
    }

    if(!board.includes('')) {
        tie = true;
    }

    //alt
    /*if(board.indexOf('') === -1) {
        tie = true} */
}

//change turns
function switchPlayerTurn() {

    //do not change the turn if the game is over
    if(winner || tie) {
        return
    }

    //swap the player between X and O
    if(turn === 'X') {
        turn = 'O'
    } else {
        turn = 'X'
    }
}


//add the piece
function placePiece(index) {
    board[index] = turn
}


/*----------------------------- Event Listeners -----------------------------*/

//6) Handle a player clicking a square with a `handleClick` function.

//loop through the squares
for (let i = 0; i < squareEls.length; i++) {
        const squareEl = squareEls[i];
        //add a click listener
        squareEl.addEventListener('click', handleClick)
}

//Init the system
init()


//3) Upon loading, the game state should be initialized, and a function should 
//   be called to render this game state.

