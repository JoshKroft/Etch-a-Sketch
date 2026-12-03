let container = document.querySelector('.grid-container');
let grid = document.createElement('div');
grid.className = 'grid';

for (let i = 0; i < 100; i++) {
    let cell = document.createElement('div');
    cell.className = 'cell';
    grid.appendChild(cell);
}
container.appendChild(grid);
