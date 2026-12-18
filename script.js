const container = document.querySelector('#container');
const btn = document.querySelector('#gridSize-btn');


// button asks user for choice

btn.addEventListener('click', () => {
    removeGrid();
    createGrid();
});

// this function get's choice and returns choice

const CONTAINER_SIZE = 960;

function getHumanChoice(){
    const rows = prompt('Enter number of squares for row: ');
    const cols = prompt('Enter number of squares for col:  ');

    return {rows, cols};
}


// this function get's choice and removes grid and creates choice grid
function createGrid() {
    removeGrid();
    const {rows, cols} = getHumanChoice();
    const totalSquares = rows * cols;
    const boxWidth = Math.floor(CONTAINER_SIZE / cols);
    const boxHeight = Math.floor(CONTAINER_SIZE / rows);

    for(let i=0; i<totalSquares; i++){
        const box = document.createElement('div');
        box.classList.add('box');

        box.style.width = `${boxWidth}px`;
        box.style.height = `${boxHeight}px`;

        container.append(box);
    }
}

// this function removes grid when getHumanChoice() is called
function removeGrid() {
    container.innerHTML = '';
    const boxes = document.querySelectorAll('.box');

    boxes.forEach(box => {
        box.remove();
    });
}








