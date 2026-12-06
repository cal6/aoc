const fs = require('fs');
let maze = fs.readFileSync('data16.txt').toString('utf8').split("\n").map(r => r.split(""));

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

// S -> E - Result 1 2 95436
// E -> S - Result 1 3 93440

{
	let sum = 1e200;
	let results = [];
	let visited = new Map();
	let bestscore = 1e200, winners = 0;
	const rec = (l, d, x, y, v, s) => {
		if (maze[y][x] === 'E') {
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
		if (visited.get(coords) && visited.get(coords)+1000 < s) return;
		visited.set(coords, s);
		v.add(coords);
		for (let dirb = d - 1; dirb <= d + 1; dirb++) {
			let dirk = dirb;
			if (dirk < 0) dirk += 4;
			const dir = dirs[(dirk % 4)];
			const nx = x + dir[0], ny = y + dir[1];
			if (v.has(nx+'-'+ny)) continue;
			if (maze[ny] && maze[ny][nx] === '#') continue;
			rec(l + 1, dirk, nx, ny, new Set(v), s + ((dirk === d) ? 1 : 1001));
		}
	}
	let sx = 1, sy = maze[0].length-2;	
	rec(1, 1, sx, sy, new Set(), 0);
	let merged = new Set();
	results.map(r => {
		merged = new Set([...merged, ...r]);
	});
	drawmaze(maze, merged)
	console.log('Result', merged.size+1, bestscore);	
}

