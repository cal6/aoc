const fs = require('fs');
let mazei = fs.readFileSync('data18.txt').toString('utf8').split("\n").map(r => r.split(",").map(n => parseInt(n, 10)));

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

const mazex = 70; mazey = 70, bytes = 1024;
// const mazex = 6; mazey = 6, bytes = 12;

let maze = [];
for (let x = 0; x <= mazex; x++) {
	for (let y = 0; y <= mazey; y++) {
		if (!maze[y]) maze[y] = [];
		maze[y][x] = '.';
	}
}

{
	let lmaze = JSON.parse(JSON.stringify(maze));
	for (let byte = 0; byte < bytes; byte++) {
		let [x, y] = mazei[byte];
		lmaze[y][x] = '#';
	} 
	let results = [];
	let visited = new Map();
	let bestscore = 1e200, winners = 0;
	const rec = (l, d, x, y, v, s) => {
		if (y === mazey && x === mazex) {
			if (bestscore > s) {
				bestscore = s;
				winners = 1;
				results = [v];
			} else if (bestscore === s) {
				results.push(v);
				winners++;
			}
			return;
		}
		if (s >= bestscore) return;
		let coords = x+'-'+y;
		if (visited.get(coords) && visited.get(coords) <= s) return;
		visited.set(coords, s);
		v.add(coords);
		for (let dirb = d - 1; dirb <= d + 2; dirb++) {
			let dirk = dirb < 0 ? dirb + 4 : dirb;
			const dir = dirs[(dirk % 4)];
			const nx = x + dir[0], ny = y + dir[1];
			if (v.has(nx+'-'+ny)) continue;
			if (lmaze[ny] && lmaze[ny][nx] === '#') continue;
			if (nx < 0 || nx > mazex || ny < 0 || ny > mazey) continue;
			rec(l + 1, dirk, nx, ny, new Set(v), s + 1);
		}
	}
	let sx = 0, sy = 0;
	rec(1, 0, sx, sy, new Set(), 0);
	console.log('Result 1', bestscore);
}

{
	let lmaze = JSON.parse(JSON.stringify(maze));
	mazei.map(byte => {
		lmaze[byte[1]][byte[0]] = '#';
		let results = [];
		let visited = new Map();
		let bestscore = 1e200, winners = 0;
		const rec = (l, d, x, y, v, s) => {
			if (winners > 0) return;
			if (y === mazey && x === mazex) {
				if (bestscore > s) {
					bestscore = s;
					winners = 1;
					results = [v];
				} else if (bestscore === s) {
					results.push(v);
					winners++;
				}
				return;
			}
			if (s >= bestscore) return;
			let coords = x+'-'+y;
			if (visited.get(coords) && visited.get(coords) <= s) return;
			visited.set(coords, s);
			v.add(coords);
			for (let dirb = d - 1; dirb <= d + 2; dirb++) {
				let dirk = dirb < 0 ? dirb + 4 : dirb;
				const dir = dirs[(dirk % 4)];
				const nx = x + dir[0], ny = y + dir[1];
				if (v.has(nx+'-'+ny)) continue;
				if (lmaze[ny] && lmaze[ny][nx] === '#') continue;
				if (nx < 0 || nx > mazex || ny < 0 || ny > mazey) continue;
				rec(l + 1, dirk, nx, ny, new Set(v), s + 1);
			}
		}
		let sx = 0, sy = 0;
		rec(1, 0, sx, sy, new Set(), 0);
		if (winners === 0) { 
			console.log('Result 2', byte.join(','));
			process.exit();
		}
	})
}

