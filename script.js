const container = document.createElement('grid-container')

function createGrid(rows, cols) {
    container.innerText = '';    

    const totalCells = rows * cols;
    for (let i = 0; i < totalCells; i++) {
        const cell = document.createElement("div");
        cell.classList.add('grid-item')
        container.appendChild(cell);
    }
}

createGrid(16,16);