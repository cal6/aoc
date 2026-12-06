const fs = require('fs');

{
	let data = fs.readFileSync('data06.txt').toString('utf8').split("\n").map(r => r.trim().split(/\s+/));
	let cols = data[0].length;
	let rows = data.length;
	let res = 0, maths = [];
	for (let r = 0; r < rows-1; r++) {
		for (let c = 0; c < cols; c++) {
			if (!maths[c]) maths[c] = [];
			maths[c].push(data[r][c], data[rows-1][c]);
		}
	}
	maths.map(m => {
		m.pop();
		res += eval(m.join(' '));
	})
	console.log('Star 1', res);
}

{
	let res = 0;
	let data = fs.readFileSync('data06.txt').toString('utf8').split("\n");
	let matrix = [], maths = [];
	data.map((r, idx) => {
		if (!matrix[idx]) matrix[idx] = [];
		r.split('').map(n => matrix[idx].push(n));
	});
	let cmath = 0;
	for (let x = data[0].length - 1; x >= 0; x--) {
		for (let y = 0; y < data.length; y++) {
			if (!maths[cmath]) maths[cmath] = [];
			maths[cmath].push(matrix[y][x]);
			if (matrix[y][x] === '+' || matrix[y][x] === '*') {
				cmath++
			}
		}
	}
	maths.map(math => {
		let sign = math.pop();
		math = math.join('').trim().replace(/\s+/g, sign);
		res += eval(math);
	})

	console.log('Star 2', res);
}

