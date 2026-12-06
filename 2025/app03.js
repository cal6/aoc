const fs = require('fs');
let data = fs.readFileSync('data03.txt').toString('utf8').split("\n");

const findlargest = (r, leave) => {
	r = r.split('');
	let rem = r.length - leave;
	let largest = 0;
	for (let i = 0; i < rem; i++) {
		let cut = false;
		for (x = 0; x < r.length - 1; x++) {
			if (cut) continue;
			if (r[x] < r[x+1]) { 
				r.splice(x, 1);
				cut = true;
				break;
			}
		}
		if (!cut) { 
			if (r[r.length-2] < r[r.length-1])
				r.splice(r.length-2, 1);
			else
				r.splice(r.length-1, 1);
		}
	}
	return parseInt(r.join(''), 10);
}

{
	let res = 0;
	data.map(r => {
		res += findlargest(r, 2)
	});
	console.log('Star 1', res);
}

{
	let res = 0;
	data.map(r => {
		res += findlargest(r, 12)
	});
	console.log('Star 2', res);
}

