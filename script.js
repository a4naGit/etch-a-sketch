const container = document.querySelector('#container');
const btn = document.querySelector('#gridSize-btn');

btn.addEventListener('click', () => {
    getHumanChoice();
});

function getHumanChoice(size){
    size = prompt('Grid size value: ');
    return size;
}

function createGrid(size) {

    const totalSquares = size * size;

    for(let i=0; i<totalSquares; i++){
        const box = document.createElement('div');
        box.classList.add('box');
        container.append(box);
    }
}

createGrid(getHumanChoice());




