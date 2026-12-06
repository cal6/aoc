const fs = require('fs');
let data = fs.readFileSync('data07.txt').toString('utf8').split("\n").map(r => r.split(''));

{
	let res = 0, beans = [];
	beans[0] = [data[0].indexOf('S')];
	for (let y = 1; y < data.length; y++) {
		beans[y] = [];
		beans[y-1].map(bean => {
			if (data[y][bean] === '^') {
				if (bean - 1 >= 0) beans[y].push(bean-1);
				if (bean + 1 < data[y].length) beans[y].push(bean+1);
				res++;
			} else { beans[y].push(bean); }
		});
		beans[y] = [...new Set(beans[y])];
	}
	console.log('Star 1', res);
}

{
	let res = 0, beans = [];
	beans[0] = {};
	beans[0][data[0].indexOf('S')] = 1;
	for (let y = 1; y < data.length; y++) {
		beans[y] = {};
		for (let [bean, occs] of Object.entries(beans[y-1])) {
			bean = parseInt(bean, 10);
			if (y > 0 && y < data[y].length && data[y][bean] === '^') {
				beans[y][bean-1] = beans[y][bean-1] ? beans[y][bean-1] + occs : occs;
				beans[y][bean+1] = beans[y][bean+1] ? beans[y][bean+1] + occs : occs;
			} else { beans[y][bean] = beans[y][bean] ? beans[y][bean] + occs : occs; }
		}
	}
	for (let [bean, occs] of Object.entries(beans[data.length-1])) { res += occs; }
	console.log('Star 2', res);
}

