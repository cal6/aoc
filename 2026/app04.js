const fs = require('fs');
let data = fs.readFileSync('data04.txt').toString('utf8').split("\n");

const comp = (ss, s2) => {
	let eq = true;
	ss.map(s1 => {
		for (let i = 0; i < s1.length; i++) {
			const l1 = s1[i], l2 = s2[i];
			if (!l2) break;
			if (l1 === '?' || l2 === '?') continue;
			if (l1 !== l2) { eq = false; break; }
		}
	});
	return eq;
}

const findpatlen = (s) => {
	let parts = 1;
	for (let i = 1; i <= s.length; i++) {
		let prevs = [s.substr(0, i)];
		let found = true;
		for (let j = i; j < s.length; j += i) {
			const part = s.substr(j,i);
			if (!comp(prevs, part)) found = false;
			prevs.push(part);
		}
		parts = i;
		if (found) break;
	}
	return parts;
}

{
	let res = 0;
	data.map(r => {
		let patlen = findpatlen(r);
		res += patlen;
	})
	console.log('Star 1', res);
}

{
	let res = 0;
	let patlen = findpatlen(data.join(''));
	res += patlen;
	console.log('Star 2', res);
}