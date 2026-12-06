const fs = require('fs');
const util = require('util');

let mazes = fs.readFileSync('data13.txt').toString('utf8').split("\n\n");


const transposeArray = (arr) => {
    var newArray = [];
    for (var i = 0; i < arr[0].length; i++){
        newArray.push([]);
    };
    for (var i = 0; i < arr.length; i++){
        for (var j = 0; j < arr[0].length; j++){
            newArray[j].push(arr[i][j]);
        };
    };
    return newArray;
}

const mazeToRC = (m) => {
	const rows    = m.split("\n");
	const columns = transposeArray(m.split("\n").map(n => n.split('')));
	return [rows, columns.map(r => r.join(''))];
}

{
	let sum = 0;
	mazes.map((m, mi) => {
		const [rows, cols] = mazeToRC(m);
		for (let i = 1; i < rows.length; i++) {
			const left = rows.slice(0, i).reverse().join('');
			const right = rows.slice(i).join('');
			if (left.indexOf(right) === 0 || right.indexOf(left) === 0) {
				sum += (100 * i);
			}
		}
		for (let i = 1; i < cols.length; i++) {
			const left = cols.slice(0, i).reverse().join('');
			const right = cols.slice(i).join('');
			if (left.indexOf(right) === 0 || right.indexOf(left) === 0) {
				sum += (i)
			}
		}
	})
	console.log('Result 1', sum);
}

{
	let sum = 0;
	mazes.map((m, mi) => {
		const [rows, cols] = mazeToRC(m);
		for (let i = 1; i < rows.length; i++) {
			let left = rows.slice(0, i).reverse().join('').split('');
			const right = rows.slice(i).join('');
			for (let s = 0; s < Math.min(left.length, right.length); s++) {
				left[s] = (left[s] === '#' ? '.' : '#');
				if (left.join('').indexOf(right) === 0 || right.indexOf(left.join('')) === 0) {
					// console.log('['+mi+'] Row match at ['+(i)+']/['+s+']');
					sum += (100 * i);
					return;
				}
				left[s] = left[s] === '#' ? '.' : '#';
			}
		}
		for (let i = 1; i < cols.length; i++) {
			let left = cols.slice(0, i).reverse().join('').split('');
			const right = cols.slice(i).join('');
			for (let s = 0; s < Math.min(left.length, right.length); s++) {
				left[s] = (left[s] === '#' ? '.' : '#');
				if (left.join('').indexOf(right) === 0 || right.indexOf(left.join('')) === 0) {
					// console.log('['+mi+'] Col match at ['+(i)+']/['+s+']');
					sum += (i);
					return;
				}
				left[s] = left[s] === '#' ? '.' : '#';
			}
		}
	});
	console.log('Result 2', sum);
}
