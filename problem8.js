/*
    Problem 8: 
        You will be given the final shape of an X O game you need to define which of the players win (x or o).
*/

const board = [
    ["X", "O", "X"],
    ["O", "X", "O"],
    ["O", "X", "X"]
];

function getWinner(board) {
    const winningCases = [
        // Rows
        [[0, 0], [0, 1], [0, 2]],
        [[1, 0], [1, 1], [1, 2]],
        [[2, 0], [2, 1], [2, 2]],

        // Columns
        [[0, 0], [1, 0], [2, 0]],
        [[0, 1], [1, 1], [2, 1]],
        [[0, 2], [1, 2], [2, 2]],

        // Diagonals
        [[0, 0], [1, 1], [2, 2]],
        [[0, 2], [1, 1], [2, 0]],
    ];

    for (let win of winningCases) {
        const [a, b, c] = win;

        const first = board[a[0]][a[1]];
        const second = board[b[0]][b[1]];
        const third = board[c[0]][c[1]];

        if (first && first === second && second === third) {
            return first;
        }
    }

    return "No Winner";
}
const winner = getWinner(board);
console.log(winner);