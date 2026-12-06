const fs = require('fs');
const util = require('util');

let m = fs.readFileSync('data08.txt').toString('utf8').split("\n").map(r => r.split(' = '));
let dirs = m.shift()[0].split('');
m.shift();
let map = {};
m.map(r => map[r[0]] = r[1].replace('(', '').replace(')', '').split(', '));


const smallestCommons2 = (arr) => {
	let min = Math.min(...arr);
	let least = 1;
	for (let i = min; i > 1; i--) {
		let istrue = true;
		arr.map(n => { if (!Number.isInteger(n / i)) { istrue = false; } })
		if (istrue) least = i;
	}
	return least;
}

const gcd = (a, b) => a ? gcd(b % a, a) : b;
const lcm = (a, b) => a * b / gcd(a, b);

{
		let sum = 0;
		let curstr = 'AAA';
		while (true) {

			sum++; let nxt = dirs.shift(); dirs.push(nxt); let idx = nxt === 'R' ? 1 : 0;
			
			curstr = map[curstr][idx];
			if (curstr === 'ZZZ') break;

		}
		console.log('Result 1', sum);
}

{
	let sum = 0;
	let curstrs = [];
	m.map(i => { if (i[0].endsWith('A')) curstrs.push(i[0]); });
	let distances = new Array(curstrs.length).fill(0);
	while (true) {

		sum++; let nxt = dirs.shift(); dirs.push(nxt); let idx = nxt === 'R' ? 1 : 0;

		let finished = true;
		curstrs.map((cs, i) => {
			curstrs[i] = map[cs][idx];
			if (curstrs[i].endsWith('Z') && !distances[i]) distances[i] = sum;
		});

		distances.map(d => { if (d === 0) finished = false; })
		if (finished) break;
	}
	sum = distances.reduce(lcm);
	console.log('Result 2', sum);
}





