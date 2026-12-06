const fs = require('fs');
let botst = fs.readFileSync('data14.txt').toString('utf8').split("\n");

const mazesizex = 101, mazesizey = 103;
const dirs  = [[0, -1], [1, 0], [0, 1], [-1, 0]];
const corns = [[-1, -1], [1, 1], [-1, 1], [1, -1]];

const findtree = (bots) => {
	let row = []
	bots.forEach(b => {
		if (!row[b.y]) row[b.y] = [];
		row[b.y].push(b.x);
	});
	let maxc = 0;
	row.map(r => {
		r.sort();
		let curc = 0;
		for (let i = 1; i < r.length; i++) {
			if (r[i-1] === r[i]-1) { curc++; continue; }
			maxc = Math.max(curc, maxc);
		}
	});
	return maxc;
}


const findbots = (bots, x, y) => {
	let obots = [];
	bots.forEach((bot, key) => {
		if (bot.x === x && bot.y === y) { obots.push(bot); }
	});
	return obots;
}

const drawmaze = (bots) => {
	let out = '';
	for (let y = 0; y < mazesizey; y++) {
		r = '';
		for (let x = 0; x < mazesizex; x++) {
			r += findbots(bots, x,y).length > 0 ? '#' : '.';
		}
		out += r + "\n";
	}
	console.log(out);
}

const move = (bots) => {
	let obots = new Map();
	bots.forEach((bot, key) => {
		let nx = bot.x + bot.mx;
		if (nx < 0) nx += mazesizex;
		if (nx > mazesizex-1) nx -= mazesizex;
		let ny = bot.y + bot.my;
		if (ny < 0) ny += mazesizey;
		if (ny > mazesizey-1) ny -= mazesizey;
		obots.set(key, {x: nx, y: ny, mx: bot.mx, my: bot.my});
	});
	return obots;
}

const countscore = (bots) => {
	let sums = [0, 0, 0, 0];
	let quads = [
		[0, 0, Math.floor(mazesizex / 2)-1, Math.floor(mazesizey / 2)-1],
		[Math.ceil(mazesizex / 2), 0, mazesizex - 1, Math.floor(mazesizey / 2)-1],
		[0, Math.ceil(mazesizey / 2), Math.floor(mazesizex / 2)-1, mazesizey -1],
		[Math.ceil(mazesizex / 2), Math.ceil(mazesizey / 2), mazesizex - 1, mazesizey -1],
	];
	bots.forEach(bot => {
		quads.forEach((q, i) => {
			if (bot.x >= q[0] && bot.x <= q[2] && bot.y >= q[1] && bot.y <= q[3]) sums[i]++;
		})
	})
	return sums[0] * sums[1] * sums[2] * sums[3];
}

{
	let sum = 0;
	let bots = new Map();
	botst.map((botsr, idx) => {
		let m = botsr.match(/p=([\-0-9]+),([\-0-9]+) v=([\-0-9]+),([\-0-9]+)/).map(n => parseInt(n, 10));
		bots.set(idx, {x: m[1], y: m[2], mx: m[3], my: m[4]});
	});
	let maze;
	for (let i = 0; i < 100; i++) {
		bots = move(bots);
	}
	sum = countscore(bots);
	console.log('Result 1', sum);	
}


{
	let sum = 0;
	let bots = new Map();
	botst.map((botsr, idx) => {
		let m = botsr.match(/p=([\-0-9]+),([\-0-9]+) v=([\-0-9]+),([\-0-9]+)/).map(n => parseInt(n, 10));
		bots.set(idx, {x: m[1], y: m[2], mx: m[3], my: m[4]});
	});
	let maze;
	for (let i = 0; i < 10000; i++) {
		bots = move(bots);
		if (findtree(bots) > 20) {
			console.log('----- ['+i+'] -----');
			drawmaze(bots);
		}
	}
	sum = countscore(bots);
	console.log('Result 2', sum);	
}
