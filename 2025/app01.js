const fs = require('fs');
let data = fs.readFileSync('data01.txt').toString('utf8').split("\n");

{
	let res = 0, cn = 50;
	data.map((r) => {
		let dir = r[0];
		let n = parseInt(r.substr(1), 10);
		if (dir === 'R' && cn === 100) cn = 0;
		if (dir === 'L' && cn === 0) cn = 100;
		for (let i = 0; i < n; i++) {
			if (dir === 'R') cn++; else cn--;
			if (cn === 0) { cn = 100; } else if (cn === 100) { cn = 0; }
		}
		if (cn === 0 || cn === 100) res++;
	});
	console.log('Star 1', res);
}

{
	let res = 0, cn = 50;
	data.map((r) => {
		let dir = r[0];
		let n = parseInt(r.substr(1), 10);
		if (dir === 'R' && cn === 100) cn = 0;
		if (dir === 'L' && cn === 0) cn = 100;
		for (let i = 0; i < n; i++) {
			if (dir === 'R') cn++; else cn--;
			if (cn === 0) { res++; cn = 100; } else if (cn === 100) { res++; cn = 0; }
		}
	});
	console.log('Star 2', res);
}