const fs = require('fs');
const util = require('util');

let m = fs.readFileSync('data11.txt').toString('utf8').split("\n").map(r => r.split('').map(i => i === '#' ? true : null));
let max_y = m.length-1;
let max_x = m[0].length-1;

let emptyx = [];
let emptyy = [];
let nodes = [];

const findEmptyRowsAndNodes = () => {
	let xs = [], ys = [];
	for (let y = 0; y <= max_y; y++) {
		for (let x = 0; x <= max_x; x++) {
			if (m[y][x] && xs.indexOf(x) < 0) xs.push(x);
			if (m[y][x] && ys.indexOf(y) < 0) ys.push(y);
			if (m[y][x]) nodes.push([x, y]);
		}
	}
	xs.sort(); ys.sort();
	for (let x = 0; x <= max_x; x++) { if (xs.indexOf(x) < 0) emptyx.push(x); }
	for (let y = 0; y <= max_y; y++) { if (ys.indexOf(y) < 0) emptyy.push(y); }
}

findEmptyRowsAndNodes();

const findDistance = (n1, n2, mult) => {
	let distance = Math.abs(n2[0] - n1[0]) + Math.abs(n2[1] - n1[1]);
	for (let x = Math.min(n1[0], n2[0]); x < Math.max(n1[0], n2[0]); x++) if (emptyx.indexOf(x) > -1) distance += mult-1;
	for (let y = Math.min(n1[1], n2[1]); y < Math.max(n1[1], n2[1]); y++) if (emptyy.indexOf(y) > -1) distance += mult-1;
	return distance;
}

{
	let sum = 0;
	for (let n1 = 0; n1 < nodes.length-1; n1++) {
		for (let n2 = n1+1; n2 < nodes.length; n2++) {
			sum += findDistance(nodes[n1], nodes[n2], 2);
		}
	}
	console.log('Result 1', sum);
}

{
	let sum = 0;
	for (let n1 = 0; n1 < nodes.length-1; n1++) {
		for (let n2 = n1+1; n2 < nodes.length; n2++) {
			sum += findDistance(nodes[n1], nodes[n2], 1000000);
		}
	}
	console.log('Result 2', sum);
}

