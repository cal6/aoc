const fs = require('fs');
let data = fs.readFileSync('data02.txt').toString('utf8').split(",").map(r => r.split("-"));


const isValidId = (id) => {
	let hasrepeat = false;
	for (let i = 1; i <= Math.ceil(id.length / 2); i++) {
		if (hasrepeat) continue;
		let pat = id.substr(0, i);
		let rept = id.length / pat.length;
		if (rept !== Math.round(rept)) continue;
		let rep = Array(id.length / pat.length).fill(pat).join('');
		if (!hasrepeat) hasrepeat = rep === id;
	}
	return hasrepeat;
}

{
	let res = 0;
	data.map((r) => {
		for (let i = parseInt(r[0], 10); i <= parseInt(r[1], 10); i++) {
			const s = i.toString(10);
			if (s.length !== s.length / 2 * 2) continue;
			if (s.substr(0,s.length/2) === s.substr(s.length/2)) res +=i;
		}
	});
	console.log('Star 1', res);
}

{
	let res = 0;
	data.map((r) => {
		for (let i = parseInt(r[0], 10); i <= parseInt(r[1], 10); i++) {
			if (i < 11) continue;
			if (isValidId(i.toString(10))) { res += i; }
		}
	});
	console.log('Star 2', res);
}

