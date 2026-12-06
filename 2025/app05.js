const fs = require('fs');
let [ranges, ids] = fs.readFileSync('data05.txt').toString('utf8').split("\n\n").map(r => r.split("\n"));
ranges = ranges.map(r => r.split('-').map(i => parseInt(i, 10)))
ids = ids.map(i => parseInt(i, 10));

const calcintersect = (r1, r2) => {
	if (r1[0] === -1) return;
	if (r1[1] < r2[0] || r1[0] > r2[1]) return;
	else if (r1[0] >= r2[0] && r1[1] <= r2[1]) { r1[0] = -1; r1[1] = -1; }
	else if (r1[0] < r2[0] && r1[1] <= r2[1]) r1[1] = r2[0]-1;
	else if (r1[0] >= r2[0] && r1[1] > r2[1]) r1[0] = r2[0]+1;
}

{
	let res = 0;
	ids.map(i => {
		let isfresh = false;
		ranges.map(r => {
			if (i >= r[0] && i <= r[1]) isfresh = true;
		});
		if (isfresh) res++;
	})
	console.log('Star 1', res);
}

{
	let res = 0;
	ranges.map((r1, idx1) => {
		ranges.map((r2, idx2) => {
			if (idx1 === idx2) return;
			calcintersect(r1, r2);
		});
	})
	ranges.map(r => {
		if (r[0] === -1) return;
		res += r[1] - r[0] + 1;
	});

	console.log('Star 2', res);
}

