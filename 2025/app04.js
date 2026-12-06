const fs = require('fs');
let data = fs.readFileSync('data04.txt').toString('utf8').split("\n").map(r => r.split(''));

const neighbourcount = (x, y, maxneighbours = 4) => {
	let neighbours = 0, accessible = true;
	for (let x1 = x - 1; x1 <= x + 1; x1++) {
		for (let y1 = y - 1; y1 <= y + 1; y1++) {
			if (x1 < 0 || y1 < 0) continue;
			if (x1 > data[0].length - 1 || y1 > data.length - 1) continue;
			if (x1 === x && y1 === y) continue;
			if (data[y1][x1] === '@') neighbours++;
		}
	}
	if (neighbours >= maxneighbours) accessible = false;
	return accessible;
}

const merge = (data, remove) => {
	remove.map(c => {
		data[c[1]][c[0]] = '.';
	});
	return data;
}

{
	let res = 0;
	data.map((row, y) => {
		row.map((roll, x) => {
			if (roll !== '@') return;
			if (neighbourcount(x, y) === true) res += 1;
		})
	});
	console.log('Star 1', res);
}

{
	let res = 0, removed = 1e200, newdata = merge(data, []), removerolls = [];
	while (removed > 0) {
		removed = 0;
		newdata.map((row, y) => {
			row.map((roll, x) => {
				if (roll !== '@') return;
				if (neighbourcount(x, y) === true) { 
					removerolls.push([x, y]);
					removed++;
					res += 1;
				}
			})
		});
		newdata = merge(newdata, removerolls);
	}
	console.log('Star 2', res);
}

