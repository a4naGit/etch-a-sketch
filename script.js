const container = document.querySelector('#container');
const btn = document.querySelector('#gridSize-btn');

// button asks user for choice

btn.addEventListener('click', () => {

    getHumanChoice();
});


function getHumanChoice(){
    const userInputRow = prompt('Enter number of squares for row: ');
    const userInputCol = prompt('Enter number of squares for col:  ');

    let total = userInputRow * userInputCol;
    
    return total;
}

//if choice entered remove grid
// function removeGrid() {
//     if (getHumanChoice) {

//     }
// }

function createGrid() {

    const totalSquares = getHumanChoice();

    for(let i=0; i<totalSquares; i++){
        const box = document.createElement('div');
        box.classList.add('box');
        container.append(box);
    }
}


createGrid();





