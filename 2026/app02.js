const fs = require('fs');
let data = fs.readFileSync('data02.txt').toString('utf8').split("");
const part = 'roygbv', ordered = 'rvbgyo';

{
	let res = 0, ppos = 0;
	data.map(n => {
		let pos = part.indexOf(n, ppos+1);
		if (pos > -1) { res += pos - ppos; ppos = pos; }
		else { res += part.length - ppos; pos = part.indexOf(n); res += pos; ppos = pos; }
	});
	console.log('Star 1', res);
}

{
	let nums = [];
	data.map(n => {
		let num = nums.find(k => k.n === n);
		if (!num) nums.push({n: n, c: 1}); else num.c++;
	});
	let neworder = '';
	ordered.split('').map(l => {
		let num = nums.find(k => k.n === l);
		if (num)
			neworder += l.repeat(num.c);
	});
	console.log(neworder);
	let res = 0, ppos = 0;
	neworder.split('').map(n => {
		let pos = part.indexOf(n, ppos+1);
		if (pos > -1) { res += pos - ppos; ppos = pos; }
		else { res += part.length - ppos; pos = part.indexOf(n); res += pos; ppos = pos; }
	});
	console.log('Star 2', res);
}