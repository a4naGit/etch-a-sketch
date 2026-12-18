const container = document.querySelector('#container');
const btn = document.querySelector('#gridSize-btn');

//  !!!!!!!!!! ONCE A CHOICE IS ENTERED REMOVE PREVIOUS GRID !!!!
// REMOVES ALL DIVS FROM CONTAINER ON AN INPUT BUT DOES NOT CREATES NEW DIVS
//  NOW IT REMOVES AND ADDS DIVS BUT ASKS FOR INPUT TWICE


// button asks user for choice

btn.addEventListener('click', () => {
    removeGrid();
    createGrid();
});

// this function get's choice and returns choice

function getHumanChoice(){
    const userInputRow = prompt('Enter number of squares for row: ');
    const userInputCol = prompt('Enter number of squares for col:  ');

    let total = userInputRow * userInputCol;
    
    return total;
}


// this function get's choice and removes grid and creates choice grid
function createGrid() {
    removeGrid();
    const totalSquares = getHumanChoice();
    

    for(let i=0; i<totalSquares; i++){
        const box = document.createElement('div');
        box.classList.add('box');
        container.append(box);
    }
}

// this function removes grid when getHumanChoice() is called
function removeGrid() {
    const boxes = document.querySelectorAll('.box');

    boxes.forEach(box => {
        box.remove();
    });
}








