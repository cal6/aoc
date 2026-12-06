const fs = require('fs');
let maze = fs.readFileSync('data10.txt').toString('utf8').split("\n").map(r => r.split("").map(n => parseInt(n, 10)));

const drawmaze = (maze, ha) => {
	let out = '';
	maze.map((r, y) => {
		let row = '';
		r.map((i, x) => {
			if (ha[y+'-'+x] && i === '.') row += '#';
			else row += i;
		})
		out += row + "\n";
	});
	console.log(out);
}

const dirs = [[0, -1], [1, 0], [0, 1], [-1, 0]];


{
	let sum = 0;
	let trails = {};
	const tracktrail = (cl, x, y, dir, sx, sy) => {
		if (maze[y+dirs[dir][1]] && maze[y+dirs[dir][1]][x+dirs[dir][0]] === cl+1) {
			const nx = x+dirs[dir][0], ny = y+dirs[dir][1];
			if (cl+1 === 9) { if (!trails[sx+'-'+sy+'-'+nx+'-'+ny]) sum += 1; trails[sx+'-'+sy+'-'+nx+'-'+ny] = true; return true; }
			for (let d = 0; d < 4; d++) tracktrail(cl+1, nx, ny, d, sx, sy);
		}
		return false;
	}
	maze.map((r, y) => { r.map((i, x) => {
		if (i === 0) for (let d = 0; d < 4; d++) tracktrail(0, x, y, d, x, y);
	})});
	console.log('Result 1', sum);	
}

{
	let sum = 0;
	let trails = {};
	const tracktrail = (cl, x, y, dir, sx, sy) => {
		if (maze[y+dirs[dir][1]] && maze[y+dirs[dir][1]][x+dirs[dir][0]] === cl+1) {
			const nx = x+dirs[dir][0], ny = y+dirs[dir][1];
			if (cl+1 === 9) { sum += 1; return true; }
			for (let d = 0; d < 4; d++) tracktrail(cl+1, nx, ny, d, sx, sy);
		}
		return false;
	}
	maze.map((r, y) => { r.map((i, x) => {
		if (i === 0) for (let d = 0; d < 4; d++) tracktrail(0, x, y, d, x, y);
	})});
	console.log('Result 2', sum);	
}
