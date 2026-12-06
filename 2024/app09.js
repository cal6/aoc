const fs = require('fs');
let nums = fs.readFileSync('data09.txt').toString('utf8').split("").map(r => parseInt(r, 10));



{
	let sum = 0;
	let row = [];
	for (let i = 0, n = 0; i < nums.length; i += 2, n++) {
		row = row.concat(new Array(nums[i]).fill(n));
		if (nums[i+1])
			row = row.concat(new Array(nums[i+1]).fill('.'));
	}
	const removedots = (arr) => {
		for (let i = arr.length - 1; i > 0; i--) {
			if (arr[i] === '.') { arr.pop(); continue; }
			break;
		}
		return arr;
	}
	for (let i = 0, n = row.length-1; ; i++) {
		row = removedots(row);
		if (row[i] === '.') row[i] = row.pop();
		if (row[i+1] === undefined) break;
	}
	row.map((n, i) => {
		sum += n * i;
	})
	console.log('Result 1', sum);	
}

{
	let sum = 0;
	let objs = [];
	for (let i = 0, n = 0; i < nums.length; i += 2, n++) {
		objs.push({n: n, p: nums[i]});
		if (nums[i+1] !== undefined)
			objs.push({n: [], p: nums[i+1]});
	}
	for (let i = 1; i < objs.length; i += 2) {
		let available = objs[i].p;
		for (let j = objs.length - 1; j > i; j--) {
			if (!Array.isArray(objs[j].n) && available >= objs[j].p) {
				available -= objs[j].p;
				objs[i].n.push(JSON.parse(JSON.stringify(objs[j])));
				objs[j].n = [];
			}
		}
	}
	let n = 0;
	objs.map(o => {
		if (!Array.isArray(o.n)) {
			for (let i = 0; i < o.p; i++) {
				sum += n * o.n;
				n++;
			}
		} else {
			let ss = 0;
			o.n.map(p => {
				for (let i = 0; i < p.p; i++) {
					sum += n * p.n;
					n++; ss++;
				}
			})
			if (ss < o.p) { n += o.p - ss; }
		}
	});
	// console.log(require('util').inspect(objs, null, 10));
	console.log('Result 2', sum);	
}
