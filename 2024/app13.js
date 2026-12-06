const fs = require('fs');
const mathjs = require('mathjs');
let blocks = fs.readFileSync('data13.txt').toString('utf8').split("\n\n").map(r => r.split("\n"));

const isint = (n) => {
	return Math.abs(n - Math.round(n)) < 0.0001;
}
const findmatch = (ax, ay, bx, by, tx, ty, coef = 0) => {
	let m1 = [[ax, bx], [ay, by]];
	let m2 = [(tx + coef), (ty + coef)];
	let res = mathjs.lusolve(m1, m2);
	// console.log(res);
	if (isint(res[0][0]) && isint(res[1][0])) return [Math.round(res[0][0]), Math.round(res[1][0])];
	return null;
}

{
	let sum = 0;
	blocks.map(b => {
		let [_1, ax, ay] = b[0].match(/Button A: X\+([0-9]+), Y\+([0-9]+)/).map(n => parseInt(n, 10));
		let [_2, bx, by] = b[1].match(/Button B: X\+([0-9]+), Y\+([0-9]+)/).map(n => parseInt(n, 10));
		let [_3, tx, ty] = b[2].match(/Prize: X=([0-9]+), Y=([0-9]+)/).map(n => parseInt(n, 10));
		const res = findmatch(ax, ay, bx, by, tx, ty);
		if (res) {
			sum += res[0] * 3 + res[1];
		}
	})
	console.log('Result 1', sum);	
}

{
	const addsom = 10000000000000;
	let sum = 0;
	blocks.map(b => {
		let [_1, ax, ay] = b[0].match(/Button A: X\+([0-9]+), Y\+([0-9]+)/).map(n => parseInt(n, 10));
		let [_2, bx, by] = b[1].match(/Button B: X\+([0-9]+), Y\+([0-9]+)/).map(n => parseInt(n, 10));
		let [_3, tx, ty] = b[2].match(/Prize: X=([0-9]+), Y=([0-9]+)/).map(n => parseInt(n, 10));
		const res = findmatch(ax, ay, bx, by, tx, ty, addsom);
		if (res) {
			sum += res[0] * 3 + res[1];
		}
	})
	console.log('Result 2', sum);	
}
