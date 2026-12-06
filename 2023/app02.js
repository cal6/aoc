const fs = require('fs');


const rows = fs.readFileSync('data02.txt').toString('utf8').split("\n");
let games = [];
rows.forEach(game => {
	let row = game.split(': ');
	let ga = [];
	row[1].split(';').forEach((hf, i) => {
		ga[i] = {};
		hf = hf.trim();
		let piles = hf.split(',').map(p => {
			p = p.trim();
			const [am, name] = p.split(' ');
			ga[i][name.trim()] = parseInt(am, 10);
		});
	});
	games.push(ga);
});

const limits = {'red': 12, 'green': 13, 'blue': 14};

{
	let sum = 0;
	games.forEach((game, id) => {
		let add = true;
		for (const cn in limits) {
			const cv = limits[cn];
			game.forEach(hf => {
				if (hf[cn] > cv) add = false;
			})
		}
		if (add) { sum += id+1; }
	})
	console.log('Result 1', sum);
}


{
	let sum = 0;
	games.forEach((game, id) => {
		let max = {'blue': 0, 'red': 0, 'green': 0};
		for (const cn in limits) {
			game.forEach(hf => {
				max[cn] = Math.max(max[cn], hf[cn] || 0);
			});
		}
		sum += max['blue'] * max['red'] * max['green'];
	})
	console.log('Result 2', sum);
}