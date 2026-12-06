const fs = require('fs');
const util = require('util');

let m = fs.readFileSync('data12.txt').toString('utf8').split("\n").map(r => r.split(' '));

const isMatch = (c, cand) => {
	const sk = cand.split('0').filter(n => !!n);
	return sk.join('-') === c.join('-') ? 1 : 0;
}


const findMatches = (r, c) => {
	let matches = 0;
	let bm = c.map(i => ''.padStart(i, '1'));
	let rm = r.split('').map(n => n === '#' ? '1' : (n === '.' ? '0' : n));
	let qc = rm.filter(n => n === '?').length;
	console.log(Math.pow(2, qc));
	for (let i = 0; i < Math.pow(2, qc); i++) {
		let rpl = i.toString(2).padStart(qc, '0').split('');
		let s = 0;
		let bmc = rm.map(i => { if (i === '?') { s++; return rpl[s-1]; } return i; }).join('');
		matches += isMatch(bm, bmc);
	}
	return matches;
}

{
	let sum = 0;
	m.map(r => {
		sum += findMatches(r[0], r[1].split(',').map(i => parseInt(i, 10)));
	})
	console.log('Result 1', sum);
}

{
	let sum = 0;
	m.map((r, idx) => {
		let a = new Array(5).fill(r[0]).join('?');
		let b = new Array(5).fill(r[1]).join(',');
		console.log(a, b)
		sum += findMatches(a, b.split(',').map(i => parseInt(i, 10)));
		console.log(idx, sum);
	});
	console.log('Result 2', sum);
}
