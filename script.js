let container = document.querySelector('.grid-container');

function createGrid(rows, cols) {
    for (let i = 0; i < rows; i++) {
        let column = document.createElement('div');
        column.className = 'column';
        for (let j = 0; j <= cols; j++) {
            let row = document.createElement('div');
            row.className = 'row';
            column.appendChild(row);
        }
        container.appendChild(column);
    }
}

createGrid(16, 16);

let hover = document.querySelectorAll('.row');

hover.forEach((event) => {
    event.addEventListener("mouseenter", () => {
        event.style.backgroundColor = "blue";
    });
});


