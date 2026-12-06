const fs = require('fs');
const util = require('util');

let maze = fs.readFileSync('data14.txt').toString('utf8').split("\n").map(r => r.split(''));


const tilt = (imaze, dir) => {
	let rmaze = [];
	imaze.map((r, y) => { rmaze[y] = []; r.map((i, x) => { rmaze[y][x] = i !== 'O' ? i : '.' }) });

	let minx = dir[0] === -1 ? 0 : imaze[0].length - 1, 
		dirx = dir[0] === -1 ? 'u' : 'd';
	let miny = dir[1] === -1 ? 0 : imaze.length - 1, 
		diry = dir[1] === -1 ? 'u' : 'd';

	for (let x = minx; x >= 0 && x < imaze[0].length; (dirx === 'u' ? x++ : x--)) {
		for (let y = miny; y >= 0 && y < imaze.length; (diry === 'u' ? y++ : y--)) {
			const s = imaze[y][x];
			if (s === 'O') {
				for (let nx = x, ny = y; ; nx += dir[0], ny += dir[1]) {
					if (nx < 0 || ny < 0 || ny >= imaze.length || nx >= imaze[0].length || rmaze[ny][nx] !== '.') { 
						rmaze[ny - dir[1]][nx - dir[0]] = 'O'; 
						break; 
					}
				}
			}
		}
	}
	return rmaze;
}

const drawmaze = (maze) => {
	let out = '';
	maze.map(r => {
		out += r.join('') + "\n";
	});
	console.log(out);
}

const summaze = (maze) => {
	let sum = 0;
	maze.map((r, y) => {
		const s = maze.length - y;
		sum += r.filter(x => x === 'O').length * s;
	})
	return sum;
}

{
	const nmaze = tilt(maze, [0, -1]);
	let sum = summaze(nmaze);
	console.log('Result 1', sum);
}

{
	let nmaze = [];
	maze.map((r, y) => { nmaze[y] = []; r.map((i, x) => { nmaze[y][x] = i; }) });
	for (let i = 1; i <= 1000000000; i++) {
		nmaze = tilt(nmaze, [0, -1]);
		nmaze = tilt(nmaze, [-1, 0]);
		nmaze = tilt(nmaze, [0, 1]);
		nmaze = tilt(nmaze, [1, 0]);
		if (i % 100000 === 0) console.log('Cycle', i);
	}
	let sum = summaze(nmaze);
	console.log('Result 2', sum);
}
