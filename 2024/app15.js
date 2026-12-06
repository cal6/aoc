const fs = require('fs');
let [maze, instructions] = fs.readFileSync('data15.txt').toString('utf8').split("\n\n").map(p => p.split("\n").map(r => r.split("")));
instructions = instructions.flat();

const drawmaze = (maze) => {
	let out = '';
	maze.map((r, y) => {
		let row = '';
		r.map((i, x) => {
			row += i;
		})
		out += row + "\n";
	});
	console.log(out);
}


const unique = (value, index, array) => {
  return array.indexOf(value) === index;
}

const dirs  = [[0, -1], [1, 0], [0, 1], [-1, 0]];


{
	let sum = 0;
	let lmaze = JSON.parse(JSON.stringify(maze));
	let bx, by;
	lmaze.map((r, y) => { r.map((i, x) => { if (i === '@') { bx = x; by = y; }})});
	const move = (maze, i) => {
		let dir = i === '^' ? dirs[0] : i === '<' ? dirs[3] : i === '>' ? dirs[1] : dirs[2];
		let cx = bx + dir[0], cy = by + dir[1], boxes = 0, free = 0;
		while (true) {
			if (lmaze[cy][cx] === 'O') { boxes += 1; } 
			else if (lmaze[cy][cx] === '#') { break; }
			else { free++; }
			cx = cx + dir[0];
			cy = cy + dir[1];
			if (free === 1) break;
		}
		if (free === 0) return;
		cx += dir[0] * -1;
		cy += dir[1] * -1;
		while (true) {
			if (cx === bx && cy === by) break;
			if (boxes > 0) { 
				lmaze[cy][cx] = 'O'; boxes--; 
			} else { 
				lmaze[cy][cx] = '.';
			}
			cx += dir[0] * -1;
			cy += dir[1] * -1;
		}
		lmaze[by][bx] = '.';
		bx = bx + dir[0] * free;
		by = by + dir[1] * free;
		lmaze[by][bx] = '@';
	}
	instructions.map((i, idx) => {
		move(lmaze, i);
	})
	drawmaze(lmaze);
	lmaze.map((r, y) => r.map((i, x) => {
		if (i === 'O') { sum += (y) * 100 + (x); }
	}))
	console.log('Result 1', sum);	
}

{
	let sum = 0;
	let lmaze = JSON.parse(JSON.stringify(maze));
	let pairs = [];
	lmaze.map((r, y) => {
		let nr = [];
		for (let x = 0; x < r.length; x++) {
			if (r[x] === '#') { nr.push(r[x]); nr.push('#'); }
			if (r[x] === 'O') { nr.push('['); nr.push(']'); pairs.push([nr.length-2, y]); }
			if (r[x] === '@') { nr.push(r[x]); nr.push('.'); }
			if (r[x] === '.') { nr.push(r[x]); nr.push('.'); }
		}
		lmaze[y] = nr;
	})
	let bx, by;
	const countboxes = (maze) => {
		let cnt = 0;
		maze.map((r, y) => r.map((i, x) => {
			if (maze[y][x] === '[' && maze[y][x+1] !== ']') throw new Exception('Broken box [right]');
			if (maze[y][x] === ']' && maze[y][x-1] !== '[') throw new Exception('Broken box [left]');
			if (maze[y][x] === '[') cnt++;
		}));
		return cnt;
	}
	lmaze.map((r, y) => { r.map((i, x) => { if (i === '@') { bx = x; by = y; }})});
	const move = (maze, i) => {
		let dir = i === '^' ? dirs[0] : i === '<' ? dirs[3] : i === '>' ? dirs[1] : dirs[2];
		let cx = bx + dir[0], cy = by + dir[1];
		if (lmaze[cy][cx] === '.') {
			lmaze[by][bx] = '.';
			lmaze[cy][cx] = '@';
			bx = cx; by = cy;
		} else if (lmaze[cy][cx] === '#') {
		} else if (i === '^' || i === 'v') {
			let toscan = {};
			let brk = false;
			toscan[cy] = [cx];
			let rows = [cy];
			if (lmaze[cy][cx] === '[') toscan[cy].push(cx+1); else { toscan[cy].unshift(cx-1); }
			while (true) {
				py = cy;
				cy += dir[1];
				toscan[cy] = [];
				toscan[py].map(x => {
					if (lmaze[cy][x] === '#') brk = true;
					if (!brk) {
						if (lmaze[cy][x] === ']') toscan[cy].push(x, x-1);
						if (lmaze[cy][x] === '[') toscan[cy].push(x, x+1);
					}
				});
				rows.push(cy);
				if (toscan[cy].length === 0) break;
				if (brk) break;
			}
			if (!brk) {
				let y;
				while ((y = rows.pop()) !== null) {
					if (!toscan[y]) break;
					toscan[y] = toscan[y].filter(unique);
					toscan[y].map(x => { // on down - fckup
						let s = lmaze[y][x];
						lmaze[y][x] = '.';
						lmaze[y+dir[1]][x] = s;
					});
				}
				lmaze[by][bx] = '.';
				lmaze[by+dir[1]][bx] = '@';
				by = by+dir[1];
			}
		} else {
			let boxes = 0, free = 0;
			while (true) {
				if (lmaze[cy][cx] === '[' || lmaze[cy][cx] === ']') { boxes += 1; } 
				else if (lmaze[cy][cx] === '#') { break; }
				else { free++; }
				cx = cx + dir[0];
				cy = cy + dir[1];
				if (free === 1) break;
			}
			if (free === 0) return;
			cx += dir[0] * -1;
			cy += dir[1] * -1;
			let bi = i === '<' ? -1 : 0; box = ['[',']'];
			while (true) {
				if (cx === bx && cy === by) break;
				if (boxes > 0) { 
					lmaze[cy][cx] = box[++bi % 2]; boxes--; 
				} else { 
					lmaze[cy][cx] = '.';
				}
				cx += dir[0] * -1;
				cy += dir[1] * -1;
			}
			lmaze[by][bx] = '.';
			bx = bx + dir[0] * free;
			by = by + dir[1] * free;
			lmaze[by][bx] = '@';
		}
	}
	instructions.map((i, idx) => {
		move(lmaze, i);
	})
	drawmaze(lmaze);
	lmaze.map((r, y) => r.map((i, x) => {
		if (i === '[') { sum += (y) * 100 + (x); }
	}))
	console.log('Result 2', sum);	
}
