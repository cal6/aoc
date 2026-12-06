const fs = require('fs');
const nums = fs.readFileSync('data02.txt').toString('utf8').split("\n").map(n => n.split(/\ +/).map(d => { return parseInt(d, 10); }));

const isSafe = (r) => {
	let safe = true;
	let pnum = null;
	let head = null;
	r.map(n => {
		if (pnum) {
			if (!head) head = n < pnum ? 'd' : 'u';
			if (!head) safe = false;
			if (n === pnum) safe = false;
			if (n < pnum && head === 'u') safe = false;
			if (n > pnum && head === 'd') safe = false;
			if (Math.abs(n - pnum) > 3) safe = false;
		}
		pnum = n;
	});
	return safe;
}

{
	let sum = 0;
	nums.map(r => {
		sum += isSafe(r);
	});
	console.log('Result 1', sum);	
}


{
	let sum = 0;
	nums.map(r => {
		let safe = false;
		for (let i = 0; i < r.length; i++) {
			let r2 = [...r];
			r2.splice(i, 1);
			if (isSafe(r2)) safe = true;
		}
		if (safe) sum++;
	});
	console.log('Result 2', sum);	
}