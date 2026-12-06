const fs = require('fs');
const matrix = fs.readFileSync('data04.txt').toString('utf8').split("\n").map(r => r.split(''));

const dirs = [[0, -1], [1, -1], [1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1]];


{
	let sum = 0;
	const word = 'XMAS';
	const findxmas = (level, x, y, diridx = null) => {
		let dir = null;
		if (level === 4) { ++sum; return; }
		if (level === 1) {
			dirs.map((dircont, diridx) => {
				if (matrix[y + dirs[diridx][1]] && matrix[y + dirs[diridx][1]][x + dirs[diridx][0]] === word[level]) findxmas(level + 1, x + dirs[diridx][0], y + dirs[diridx][1], diridx);
			});
		} else {
			if (matrix[y + dirs[diridx][1]] && matrix[y + dirs[diridx][1]][x + dirs[diridx][0]] === word[level]) findxmas(level + 1, x + dirs[diridx][0], y + dirs[diridx][1], diridx);
		}
		return 0;
	}
	matrix.map((row, y) => {
		row.map((letter, x) => {
			if (letter === word[0]) findxmas(1, x, y);
		});
	})
	console.log('Result 1', sum);	
}


{
	let sum = 0;
	const word = 'MAS';
	const findmas = (x, y) => {
		for (let diridx = 1; diridx < 8; diridx += 2) {
			if (
				matrix[y + dirs[diridx][1]] && matrix[y + dirs[diridx][1]][x + dirs[diridx][0]] === word[0] && 
				matrix[y + dirs[((diridx + 2) % 8)][1]] && matrix[y + dirs[((diridx + 2) % 8)][1]][x + dirs[((diridx + 2) % 8)][0]] === word[0] && 
				matrix[y + dirs[((diridx + 4) % 8)][1]] && matrix[y + dirs[((diridx + 4) % 8)][1]][x + dirs[((diridx + 4) % 8)][0]] === word[2] && 
				matrix[y + dirs[((diridx + 6) % 8)][1]] && matrix[y + dirs[((diridx + 6) % 8)][1]][x + dirs[((diridx + 6) % 8)][0]] === word[2]
			) sum++;
		}
	};

	matrix.map((row, y) => {
		row.map((letter, x) => {
			if (letter === word[1]) findmas(x, y);
		});
	})

	console.log('Result 2', sum);	
}
