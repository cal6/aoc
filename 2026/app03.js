const fs = require('fs');
let data = fs.readFileSync('data03.txt').toString('utf8').split("\n").map(r => r.split(""));
let maxy = data.length-1, maxx = data[0].length-1;

{
	let res = 0;
	for (let x = 0; x < maxx; x++) {
		for (let y = 0; y < maxy; y++) {
			if (data[y][x] === '#') {
				for (let s = 1; s <= Math.min(maxx-y, maxx-y); s++) {
					if (data[y+s][x] === '#' && data[y][x+s] === '#' && data[y+s][x+s] === '#') {
						res++;
					}
				}
			}
		}
	}
	console.log('Star 1', res);
}

const draw = (x, y, s, t) => {
	let sq = '';
	for (let dy = 0; dy <= maxy; dy++) {
		let r = '';
		for (let dx = 0; dx <= maxx; dx++) {
			if (dy === y && dx === x+t) r += '1';
			else if (dy === y+s-t && dx === x) r += '2';
			else if (dy === y+t && dx === x+s) r += '3';
			else if (dy === y+s && dx === x+s-t) r += '4';
			else r += '.';
		}
		sq += r + "\n";
	}
	if (x === 0 && y === 0 && s === 6) {
		console.log(x, y, s, t);
		console.log(sq);
	}
}

{
	let res = 0;
	for (let x = 0; x < maxx; x++) {
		for (let y = 0; y < maxy; y++) {
			for (let s = 1; s <= Math.min(maxx-y, maxx-y); s++) {
				for (let t = 0; t < s; t++) {
					// draw(x, y, s, t);
					if (data[y][x+t] === '#') {
						if (data[y+s-t][x] === '#' && data[y+t][x+s] === '#' && data[y+s][x+s-t] === '#') {
							res++;
						}
					}
				}
			}
		}
	}
	console.log('Star 2', res);
}