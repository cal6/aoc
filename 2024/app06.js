const fs = require('fs');
let maze = fs.readFileSync('data06.txt').toString('utf8').split("\n").map(r => r.split(""));

const drawmaze = (maze) => {
	let out = '';
	maze.map(r => {
		out += r.join('') + "\n";
	});
	console.log(out);
}



const dirs = [[0, -1], [1, 0], [0, 1], [-1, 0]];

{
	let sum = 0, dir = 0;
	let cx = 0, cy = 0;
	let wmaze = []; maze.map((r, y) => { wmaze[y] = []; r.map((i, x) => { wmaze[y][x] = i; if (i === '^') { cx = x; cy = y; }}) });
	const makemove = () => {
		let nx = cx + dirs[dir][0], ny = cy + dirs[dir][1];
		if (nx < 0 || ny < 0 || nx >= maze[0].length || ny >= maze.length) return false;
		if (['.', 'S'].indexOf(wmaze[ny][nx]) < 0) {
			dir = (dir + 1) % 4;
			nx = cx + dirs[dir][0];
			ny = cy + dirs[dir][1];
			if (nx < 0 || ny < 0 || nx >= maze[0].length || ny >= maze.length) return false;
		}
		wmaze[cy][cx] = 'S';
		wmaze[ny][nx] = '^';
		cx = nx; cy = ny;
		return true;
	}
	while (true) {
		const movesuccess = makemove();
		if (!movesuccess) break;
	}
	wmaze.map(r => r.map(i => { if (['S','^'].indexOf(i) >= 0) ++sum; }))
	console.log('Result 1', sum);	
}

{
	let sum = 0, dir = 0;
	let cx = 0, cy = 0;
	let wmaze;
	let visitedobstacles;
	const resetmaze = () => {
		wmaze = []; maze.map((r, y) => { wmaze[y] = []; r.map((i, x) => { wmaze[y][x] = i; if (i === '^') { cx = x; cy = y; }}) });
		visitedobstacles = {};
		dir = 0;
	}
	const makemove = () => {
		let nx = cx + dirs[dir][0], ny = cy + dirs[dir][1];
		if (nx < 0 || ny < 0 || nx >= maze[0].length || ny >= maze.length) return 0;
		for (let d = 1; d < 4; d++) {
			if (['.', 'S'].indexOf(wmaze[ny][nx]) < 0) {
				if (visitedobstacles[nx+'x'+ny] === 'd'+dir) {
					return 2;
				}
				visitedobstacles[nx+'x'+ny] = 'd'+dir;
				dir = (dir + 1) % 4;
				nx = cx + dirs[dir][0];
				ny = cy + dirs[dir][1];
				if (nx < 0 || ny < 0 || nx >= maze[0].length || ny >= maze.length) return 0;
			} else {
				break;
			}
		}
		wmaze[cy][cx] = 'S';
		wmaze[ny][nx] = '^';
		cx = nx; cy = ny;
		return 1;
	}
	maze.map((r, y) => r.map((i, x) => {
		resetmaze();
		if (wmaze[y][x] !== '.') return;
		wmaze[y][x] = '#';
		while (true) {
			const movesuccess = makemove();
			if (!movesuccess) break;
			if (movesuccess === 2) { sum += 1; break; }
		}
		// drawmaze(wmaze);
	}));
	console.log('Result 2', sum);	
}
