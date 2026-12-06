const fs = require('fs');
let maze = fs.readFileSync('data08.txt').toString('utf8').split("\n").map(r => r.split(""));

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


{
	let sum = 0;
	let hcoords = {};
	for (let x1 = 0; x1 < maze[0].length; x1++) {
		for (let y1 = 0; y1 < maze.length; y1++) {
			if (['.', '#'].indexOf(maze[y1][x1]) >= 0) continue;
			for (x2 = 0; x2 < maze[0].length; x2++) {
				for (let y2 = 0; y2 < maze.length; y2++) {
					if (maze[y1][x1] !== maze[y2][x2]) continue;
					let dx = x2 - x1, dy = y2 - y1;
					if (dx === 0 || dy === 0) continue;
					if (maze[y1-dy] && maze[y1-dy][x1-dx] !== undefined) hcoords[(y1-dy)+'-'+(x1-dx)] = 1;
					if (maze[y2+dy] && maze[y2+dy][x2+dx] !== undefined) hcoords[(y2+dy)+'-'+(x2+dx)] = 1;

				}
			}
		}
	}
	sum = Object.keys(hcoords).length;
	console.log('Result 1', sum);	
}

{
	let sum = 0;
	let hcoords = {};
	for (let x1 = 0; x1 < maze[0].length; x1++) {
		for (let y1 = 0; y1 < maze.length; y1++) {
			if (['.', '#'].indexOf(maze[y1][x1]) >= 0) continue;
			for (x2 = 0; x2 < maze[0].length; x2++) {
				for (let y2 = 0; y2 < maze.length; y2++) {
					if (maze[y1][x1] !== maze[y2][x2]) continue;
					let dx = x2 - x1, dy = y2 - y1;
					if (dx === 0 && dy === 0) continue;
					for (let x3 = x2-dx, y3 = y2-dy; ; x3 -= dx, y3 -= dy) {
						if (x3 < 0 || x3 >= maze[0].length) break;
						if (y3 < 0 || y3 >= maze.length) break;
						hcoords[(y3)+'-'+(x3)] = 1;
					}
					for (let x3 = x1+dx, y3 = y1+dy; ; x3 += dx, y3 += dy) {
						if (x3 < 0 || x3 >= maze[0].length) break;
						if (y3 < 0 || y3 >= maze.length) break;
						hcoords[(y3)+'-'+(x3)] = 1;
					}
				}
			}
		}
	}
	sum = Object.keys(hcoords).length;
	console.log('Result 2', sum);	
}
