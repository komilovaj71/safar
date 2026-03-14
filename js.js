/////////1//////////

const divs = document.querySelectorAll(`div`);

divs.forEach(div => {
    div.style.backgroundColor = 'black';
    div.style.color = 'white';
    div.style.padding = '10px';
    div.style.margin = '5px 0';
    div.style.borderBottom = '1px solid white';
    div.style.fontFamily = 'serif';
    div.style.fontSize = '20px'
});

//////////2//////////////

const cells = document.querySelectorAll('.numbers');
const restartBtn = document.getElementById('restartBtn');

cells.forEach(cell => {
    cell.addEventListener('click', function () {
        this.classList.add('selected');
    });
});

restartBtn.addEventListener('click', function () {
    cells.forEach(cell => {
        this.classList.add('selected');
    });
});
