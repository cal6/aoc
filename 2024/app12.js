const fs = require('fs');
let maze = fs.readFileSync('data12.txt').toString('utf8').split("\n").map(r => r.split(""));

const drawmaze = (maze, ha) => {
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

const dirs  = [[0, -1], [1, 0], [0, 1], [-1, 0]];
const corns = [[-1, -1], [1, 1], [-1, 1], [1, -1]];


{
	let sum = 0;
	let lmaze = JSON.parse(JSON.stringify(maze));
	let areas = [];
	const extractarea = (idx, l, x, y) => {
		lmaze[y][x] = '.';
		const getneighbours = (nx, ny) => {
			dirs.map(d => {
				if (lmaze[ny+d[1]] && lmaze[ny+d[1]][nx+d[0]] === l) { lmaze[ny+d[1]][nx+d[0]] = '.'; areas[idx].push((nx+d[0])+'-'+(ny+d[1])); getneighbours(nx+d[0], ny+d[1]); }
			});
		}
		getneighbours(x, y);
	}
	lmaze.map((r, y) => { r.map((l, x) => {
		if (lmaze[y][x] !== '.') {
			let idx = areas.length;
			areas[idx] = [l, x+'-'+y];
			extractarea(idx, l, x, y);
		}
	})});
	const numwalls = (a) => {
		let numedges = 0;
		for (let c = 1; c < a.length; c++) {
			dirs.map(d => {
				const cc = a[c].split('-').map(n => parseInt(n, 10));
				const cmp = (cc[0]+d[0])+'-'+(cc[1]+d[1]);
				if (a[c] !== cmp && a.indexOf(cmp) === -1) { ++numedges; }
			});
		}
		return numedges;
	}
	areas.map(a => { sum += (a.length-1) * numwalls(a); });
	console.log('Result 1', sum);	
}

{
	let sum = 0;
	let lmaze = JSON.parse(JSON.stringify(maze));
	let areas = [];
	const extractarea = (idx, l, x, y) => {
		lmaze[y][x] = '.';
		const getneighbours = (nx, ny) => {
			dirs.map(d => {
				if (lmaze[ny+d[1]] && lmaze[ny+d[1]][nx+d[0]] === l) { 
					lmaze[ny+d[1]][nx+d[0]] = '.'; 
					areas[idx].push((nx+d[0])+'-'+(ny+d[1])); 
					areas[idx][0][1] = Math.min(areas[idx][0][1], nx+d[0]);
					areas[idx][0][2] = Math.min(areas[idx][0][2], ny+d[1]);
					areas[idx][0][3] = Math.max(areas[idx][0][3], nx+d[0]);
					areas[idx][0][4] = Math.max(areas[idx][0][4], ny+d[1]);
					getneighbours(nx+d[0], ny+d[1]);
				}
			});
		}
		getneighbours(x, y);
	}
	lmaze.map((r, y) => { r.map((l, x) => {
		if (lmaze[y][x] !== '.') {
			let idx = areas.length;
			areas[idx] = [[l, x, y, x, y], x+'-'+y];
			extractarea(idx, l, x, y);
		}
	})});
	const numcorners = (a) => {
		let numcorn = 0;
		for (let x = a[0][1]-1; x <= a[0][3]+1; x++) {
			for (let y = a[0][2]-1; y <= a[0][4]+1; y++) {
				const k = x+'-'+y;
				if (a.indexOf(k) > -1) continue;
				dirs.map((d, idx) => {
					const cmp1 = (x+d[0])+'-'+(y+d[1]);
					const cmp2 = (x+dirs[(idx+1)%4][0])+'-'+(y+dirs[(idx+1)%4][1]);
					if (a.indexOf(cmp1) > -1 && a.indexOf(cmp2) > -1) { 
						numcorn++; 
					}
				});
				corns.map((d, idx) => {
					const cmp1 = (x+d[0])+'-'+(y+d[1]);
					const cmp2 = (x)+'-'+(y+d[1]);
					const cmp3 = (x+d[0])+'-'+(y);
					if (a.indexOf(cmp1) > -1 && a.indexOf(cmp2) === -1 && a.indexOf(cmp3) === -1) { 
						numcorn++; 
					}
				});
			}
		}
		return numcorn;
	}
	areas.map(a => { sum += (a.length-1) * numcorners(a); });
	console.log('Result 2', sum);	
}
