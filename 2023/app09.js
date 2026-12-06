const fs = require('fs');
const util = require('util');

let m = fs.readFileSync('data09.txt').toString('utf8').split("\n").map(r => r.split(' ').map(n => parseInt(n, 10)));

const consistsOfZeroes = (arr) => {
	let istrue = true;
	arr.map(i => { if (i !== 0) istrue = false; })
	return istrue;
}

const findSequenceNumber = (arr, first) => {
	let rows = [arr.slice(0)];
	while (true) {
		let row = [];
		let pnum = null;
		arr.map(n => {
			if (pnum !== null) row.push(n - pnum);
			pnum = n;
		});
		if (consistsOfZeroes(arr)) { break; }
		rows.push(row);
		arr = row;
	}
	let lastnum = 0;
	rows.reverse().map(r => {
		if (first)
			lastnum = r[0] - lastnum;
		else
			lastnum = r[r.length-1] + lastnum;
	});
	return lastnum;
}

{
	let sum = 0;
	m.map(r => {
		sum += findSequenceNumber(r, false);
	})
	console.log('Result 1', sum);
}

{
	let sum = 0;
	m.map(r => {
		sum += findSequenceNumber(r, true);
	})
	console.log('Result 2', sum);
}
