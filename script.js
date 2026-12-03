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

let change = prompt("Enter a number between 1 and 100 for the grid size:");

if (change >= 1 && change <= 100) {
    container.innerHTML = '';
    createGrid(change, change);
} else {
    alert("Invalid input. Please enter a number between 1 and 100.");
}

let hover = document.querySelectorAll('.row');

hover.forEach((event) => {
    event.addEventListener("mouseenter", () => {
        event.style.backgroundColor = "blue";
    });
});


