const fs = require('fs');
let data = fs.readFileSync('data05.txt').toString('utf8').split(" ").map(n => { return n.replace('[', '').replace(']', '')});

const isNum = (n) => {
	return n.match(/^[0-9]+$/) !== null;
}

const parseNumsStep = (b, ths, max = 1e200) => {
	if (isNum(b)) { if (parseInt((ths + b), 10) <= max) ths = ths + b; }
	else if (b.startsWith('*') && ths) { if ((ths * b.substr(1)) <= max) ths = ths * b.substr(1); }
	else if (b.startsWith('/') && ths) { ths = Math.floor(ths / b.substr(1)); }
	else if (b.indexOf('->') > -1) { if (parseInt(ths.replace(b.substr(0,1), b.substr(3,1)).replace(b.substr(0,1), b.substr(3,1)).replace(b.substr(0,1), b.substr(3,1)).replace(b.substr(0,1), b.substr(3,1)),10) <= max) ths = ths.replace(b.substr(0,1), b.substr(3,1)).replace(b.substr(0,1), b.substr(3,1)).replace(b.substr(0,1), b.substr(3,1)).replace(b.substr(0,1), b.substr(3,1)); }
	else if (b === 'bksp') { ths = ths.substr(0,ths.length-1); }
	else if (b === 'oct') { if (parseInt(ths, 10).toString(8) <= max) ths = parseInt(ths, 10).toString(8); }
	ths = (ths + '').replace(/^0+/, '');
	if (!ths) ths = '0';
	return ths;
}

const parseNums = (nums, max = 1e200) => {
	let ths = '0';
	nums.forEach(b => {
		ths = parseNumsStep(b, ths, max);
	});
	return ths;
}

{
	let res = 0, ress = new Set();
	for (let x = 0; x < data.length; x++) {
		ress.add(parseNums([data[x]]));
		for (let y = 0; y < data.length; y++) {
			ress.add(parseNums([data[x], data[y]]));
			for (let z = 0; z < data.length; z++) {
				ress.add(parseNums([data[x], data[y], data[z]]));
			}
		}
	}
	Array.from(ress).map(r => { res += parseInt(r, 10); });
	console.log('Star 1', res);
}

{
	let res = 0, ress = new Map();
	const makethread = (nr, value) => {
		for (let r of data) {
			let t = ress.get(value) || [];
			if (t.indexOf(r) > -1) continue;
			let n = parseNumsStep(nchain, 9999);
			makethread(nchain, n);
		}
	}
	data.map(n => makethread([n], '0'));
	Array.from(ress).map(r => { res += parseInt(r, 10); });
	console.log('Star 2', res);
}