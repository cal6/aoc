const fs = require('fs');


const m = fs.readFileSync('data03.txt').toString('utf8').split("\n").map(r => r.split(''));


const drawMatrix = (m) => {
	let o = '';
	for (let y = 0; y < m.length; y++) {
		for (let x = 0; x < m[y].length; x++) {
			o += m[y][x];
		}
		o += "\n";
	}
	console.log(o);
}

const isNum = (n) => {
	return !!n.match(/[0-9]/);
}

const isSym = (s) => {
	return s !== '.' && !s.match(/[0-9]/);
}

const chkNeighbours = (n) => {
	for (let y = n.y-1; y <= n.y+1; y++) {
		for (let x = n.x-1; x <= n.x + n.n.length; x++) {
			if (m[y] && m[y][x] && isSym(m[y][x])) n.isn = true;
		}
	}
}

let nums = [];
{
	let curnum = 0;
	for (let y = 0; y < m.length; y++) {
		for (let x = 0; x < m[y].length; x++) {
			if (isNum(m[y][x]) && nums[curnum]) { nums[curnum].n += m[y][x]; }
			if (isNum(m[y][x]) && !nums[curnum]) { nums[curnum] = {n: m[y][x], x: x, y: y, isn: false}; }
			if ((!isNum(m[y][x]) || x === m[y].length-1) && nums[curnum]) { chkNeighbours(nums[curnum]); curnum++; }
		}
	}
}

{
	let sum = 0;
	nums.map(n => {
		if (n.isn) sum += parseInt(n.n, 10);
	});
	console.log('Result 1', sum);
}

const isNeighbour = (x, y, n) => {
	let isn = (x >= n.x-1 && x <= n.x+n.n.length && y >= n.y-1 && y <= n.y+1);
	return isn;
}

{
	let sum = 0;
	drawMatrix(m);
	for (let y = 0; y < m.length; y++) {
		for (let x = 0; x < m[y].length; x++) {
			if (m[y][x] === '*') {
				let neighbours = [];
				nums.map(n => {
					if (isNeighbour(x, y, n)) { neighbours.push(n); }
				});
				if (neighbours.length === 2) { sum += parseInt(neighbours[0].n, 10) * parseInt(neighbours[1].n, 10); }
			}
		}
	}
	console.log('Result 2', sum);
}