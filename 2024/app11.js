const fs = require('fs');
let nums = fs.readFileSync('data11.txt').toString('utf8').split(" ").map(r => parseInt(r, 10));


const cache = {};
const getchildren = (n) => {
	n = parseInt(n, 10);
	if (cache[n] !== undefined) return cache[n];
	let ret;
	if (n === 0) { 
		ret = [1]; 
	} else {
		const s = n.toString(); 
		if ((s.length % 2) === 0) { 
			ret = [parseInt(s.substr(0, s.length/2), 10), parseInt(s.substr(s.length/2), 10)];
		} else { 
			ret = [n * 2024];
		}
	}
	cache[n] = ret;
	return ret;
}

{
	let sum = 0;
	let lnums = {}, snums = {};
	nums.map(n => { if (!lnums[n]) lnums[n] = 0; lnums[n]++; })
	for (let i = 1; i <= 25; i++) {
		snums = {};
		for (const [no, ins] of Object.entries(lnums)) {
			getchildren(no).map(ch => {
				if (!snums[ch]) snums[ch] = 0;
				snums[ch] += ins;
			});
		}
		lnums = {};
		for (const [no, ins] of Object.entries(snums)) {
			if (!lnums[no]) lnums[no] = 0;
			lnums[no] += ins;
		}
	}
	for (const [no, ins] of Object.entries(lnums)) {
		sum += ins;
	}
	console.log('Result 1', sum);	
}

{
	let sum = 0;
	let lnums = {}, snums = {};
	nums.map(n => { if (!lnums[n]) lnums[n] = 0; lnums[n]++; })
	for (let i = 1; i <= 75; i++) {
		snums = {};
		for (const [no, ins] of Object.entries(lnums)) {
			getchildren(no).map(ch => {
				if (!snums[ch]) snums[ch] = 0;
				snums[ch] += ins;
			});
		}
		lnums = {};
		for (const [no, ins] of Object.entries(snums)) {
			if (!lnums[no]) lnums[no] = 0;
			lnums[no] += ins;
		}
	}
	for (const [no, ins] of Object.entries(lnums)) {
		sum += ins;
	}
	console.log('Result 2', sum);	
}
