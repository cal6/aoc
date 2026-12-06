const fs = require('fs');
let maze = fs.readFileSync('data20.txt').toString('utf8').split("\n").map(r => r.split(""));

const drawmaze = (maze, path, lx, ly) => {
	let out = '';
	maze.map((r, y) => {
		let row = '';
		r.map((i, x) => {
			row += (lx === x && ly === y) ? '\x1b[41m'+'X'+'\x1b[0m' : (path.has(x+'-'+y) ? '\x1b[31m'+'x'+'\x1b[0m' : i);
		})
		out += row + "\n";
	});
	console.log(out);
}

const dirs  = [[0, -1], [1, 0], [0, 1], [-1, 0]];
let sx, sy, mazex = maze[0].length-1, mazey = maze.length-1;

for (let mx = 0; mx < maze[0].length; mx++) {
	for (let my = 0; my < maze.length; my++) {
		if (maze[my][mx] === 'S') { sx = mx; sy = my; }
	}
}

const resolvemaze = (maze) => {
	let visited = new Map();
	let bestscore = 1e200;
	let bestpath;
	const rec = (x, y, v, s) => {
		let coords = x+'-'+y;
		v.push(coords);
		if (maze[y][x] === 'E') {
			if (bestscore > s) {
				bestscore = s;
				bestpath = v;
			}
			return;
		}
		if (s >= bestscore) return;
		if (visited.get(coords) && visited.get(coords) <= s) return;
		visited.set(coords, s);
		dirs.map(dir => {
			const nx = x + dir[0], ny = y + dir[1];
			if (v.indexOf(nx+'-'+ny) > -1) return;
			if (maze[ny] && maze[ny][nx] === '#') return;
			if (nx < 0 || nx > mazex || ny < 0 || ny > mazey) return;
			rec(nx, ny, [...v], s + 1);
		});
	}
	rec(sx, sy, [], 0);
	return [bestscore, bestpath];
}

{
	let sum = 0;
	let [mainscore, mainpath] = resolvemaze(maze);
	let cheats = {};
	let lmaze = JSON.parse(JSON.stringify(maze));
	for (let mx = 1; mx < maze[0].length-1; mx++) {
		for (let my = 1; my < maze.length-1; my++) {
			if (maze[my][mx] === '.' || maze[my][mx] === 'S') continue;
			dirs.map(dir => {
				let nx = mx + dir[0], ny = my + dir[1];
				let ox = mx - dir[0], oy = my - dir[1];
				if (nx < 0 || nx > mazex || ny < 0 || ny > mazey) return;
				if (maze[ny][nx] === '#') return;
				if (maze[oy][ox] === '#') return;
				if (mainpath.indexOf(ox+'-'+oy) > mainpath.indexOf(nx+'-'+ny)) return;
				let cheat = (mainpath.indexOf(nx+'-'+ny) - mainpath.indexOf(ox+'-'+oy) - 1);
				if (cheat >= 100) sum++;
				if (!cheats[cheat]) cheats[cheat] = 0;
				cheats[cheat]++;
			})
		}
	}
	console.log('Result 1', sum);
}

{
	let sum = 0;
	console.log('Result 2', sum);
}

