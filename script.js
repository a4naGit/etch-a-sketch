const container = document.querySelector('#container');
const btn = document.querySelector('#gridSize-btn');

const CONTAINER_SIZE = 960;

btn.addEventListener('click', () => {
  createGrid();
});

function getHumanChoice() {
  const rows = prompt('Enter number of squares for row: ');
  const cols = prompt('Enter number of squares for col:  ');

  if (rows > 100 || cols > 100) {
    prompt("Try again, between 0-100");
    return;
  }

  return { rows, cols };
}

function createGrid() {
  removeGrid();
  const { rows, cols } = getHumanChoice();
  const totalSquares = rows * cols;
  const boxWidth = Math.floor(CONTAINER_SIZE / cols);
  const boxHeight = Math.floor(CONTAINER_SIZE / rows);

  for (let i = 0; i < totalSquares; i++) {
    const box = document.createElement('div');
    box.classList.add("box");

    box.style.width = `${boxWidth}px`;
    box.style.height = `${boxHeight}px`;

    container.append(box);
  }
}

container.addEventListener('mouseover', (e) => {
  if (e.target.classList.contains('box')) {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    e.target.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
  }
});

function removeGrid() {
  const boxes = document.querySelectorAll('.box');

  boxes.forEach((box) => {
    box.remove();
  });
}
