        const pieces = [
            ["&#9814;","&#9816;","&#9815;","&#9813;","&#9812;","&#9815;","&#9816;","&#9814;"],
            ["&#9817;","&#9817;","&#9817;","&#9817;","&#9817;","&#9817;","&#9817;","&#9817;"],
            ["","","","","","","",""],
            ["","","","","","","",""],
            ["","","","","","","",""],
            ["","","","","","","",""],
            ["&#9823;","&#9823;","&#9823;","&#9823;","&#9823;","&#9823;","&#9823;","&#9823;"],
            ["&#9820;","&#9822;","&#9821;","&#9819;","&#9818;","&#9821;","&#9822;","&#9820;"]
        ];
        const board = document.getElementById('chessBoard');
        board.innerHTML = ''; 
        for(let row=0; row<8; row++) {
            for(let col=0; col<8; col++) {
                const square = document.createElement('div');
                square.className = (row + col) % 2 === 0 ? 'white' : 'black';
                square.innerHTML = pieces[row][col];
                board.appendChild(square);
            }
        }
        // Add event listener to handle clicks on the chess board
        board.addEventListener('click', function(event) {
            if (event.target.tagName === 'DIV') {
                const piece = event.target.innerHTML;
                if (piece) {
                    alert(`You clicked on: ${piece}`);
                } else {
                    alert('This square is empty.');
                }
            }
        });
        // Add hover effect for squares
        const squares = document.querySelectorAll('.chess-board div');
        squares.forEach(square => {
            square.addEventListener('mouseover', function() {
                this.style.backgroundColor = '#ffeb3b';
            });
            square.addEventListener('mouseout', function() {
                this.style.backgroundColor = (this.className.includes('white')) ? '#f0d9b5' : '#b58863';
            });
        });