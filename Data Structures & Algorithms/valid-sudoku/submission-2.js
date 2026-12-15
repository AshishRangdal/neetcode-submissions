class Solution {
    /**
     * @param {character[][]} board
     * @return {boolean}
     */
    isValidSudoku(board) {
        for (let i = 0; i < 9; i++) {
            let seen = new Set();

            for (let j = 0; j < 9; j++) {
                let num = board[i][j];

                if (num === ".") continue;

                if (seen.has(num)) return false;

                seen.add(num);
            }
        }

        // Check columns
        for (let j = 0; j < 9; j++) {
            let seen = new Set();

            for (let i = 0; i < 9; i++) {
                let num = board[i][j];

                if (num === ".") continue;

                if (seen.has(num)) return false;

                seen.add(num);
            }
        }

        // Check 3x3 boxes
        for (let row = 0; row < 9; row += 3) {
            for (let col = 0; col < 9; col += 3) {
                let seen = new Set();

                for (let i = row; i < row + 3; i++) {
                    for (let j = col; j < col + 3; j++) {
                        let num = board[i][j];

                        if (num === ".") continue;

                        if (seen.has(num)) return false;

                        seen.add(num);
                    }
                }
            }
        }

        return true;
    }
}
