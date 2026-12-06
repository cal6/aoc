const fs = require('fs');


const m = fs.readFileSync('data05.txt').toString('utf8').split("\n\n");


const findMatch = (x, s, d, r) => {
	if (x >= s && x < s+r) return d + (x - s);
	return x;
}

{
	let seeds = m[0].replace(/[a-z\:]+/g, '').trim().split(' ').map(n => parseInt(n, 10));
	let sum = 0;
	for (i = 1; i < m.length; i++) {
		let maps = m[i].split("\n");
		let applied = new Array(seeds.length).fill(false);
		for (let j = 1; j < maps.length; j++) {
			let map = maps[j].split(' ').map(n => parseInt(n, 10));
			seeds.map((seed, idx) => {
				let newseed = findMatch(seed, map[1], map[0], map[2]);
				if (newseed !== seed && !applied[idx]) { 
					seeds[idx] = newseed;
					applied[idx] = true;
				}
			});
		}
	}
	sum = Math.min(...seeds);
	console.log('Result 1', sum);
}

const findRangeMatch = (x, r, maps) => {
	if (x + r < maps[0][1]) return [[x, r]];
	if (x > maps[maps.length-1][1] + maps[maps.length-1][2]) return [[x, r]];
	let ret = [];
	maps.map(map => {
		if (x > map[1]+map[2]) return;
		if (x + r < map[1]) return;
		if (x < map[1]) { 
			ret.push([x, map[1]-x]); 
			r = r - (map[1] - x); 
			x = map[1];
		}
		ret.push([x+(map[0]-map[1]), Math.min(map[2], r)]);
		r = r - map[2];
		x = map[1] + map[2];
		if (r > 0) { ret.push([map[1]+map[2], r - map[2]]); }
	});
	return ret;
}

{
	let sum = 1e200;
	let oseeds = m[0].replace(/[a-z\:]+/g, '').trim().split(' ').map(n => parseInt(n, 10));
	let seeds = [];
	for (let i = 0; i < oseeds.length; i += 2) {
		seeds.push([oseeds[i], oseeds[i+1]]);
	}
	for (i = 1; i < m.length; i++) {
		let nseeds = [];
		let maps = m[i].split("\n").slice(1).map(r => r.split(' ').map(n => parseInt(n, 10))).sort((a, b) => a[1] < b[1] ? -1 : 1);
		for (let j = 0; j < seeds.length; j++) {
			nseeds = nseeds.concat(findRangeMatch(seeds[j][0], seeds[j][1], maps));
		}
		seeds = nseeds;
	}
	seeds.map(s => sum = Math.min(s[0], sum))
	console.log('Result 2', sum);
}





