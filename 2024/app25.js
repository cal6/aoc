const fs = require('fs');
let mazes = fs.readFileSync('data25.txt').toString('utf8').split("\n\n").map(m => m.split("\n").map(r => r.split("")));

{
	let sum = 0;
	for (let m1 = 0; m1 < mazes.length-1; m1++) {
		for (let m2 = m1+1; m2 < mazes.length; m2++) {
			let mm1 = mazes[m1];
			let mm2 = mazes[m2];
			let mm1_isupper = mm1[0].indexOf('.') === -1;
			let mm2_isupper = mm2[0].indexOf('.') === -1;
			let mm1_islower = mm1[mm1.length-1].indexOf('.') === -1;
			let mm2_islower = mm2[mm2.length-1].indexOf('.') === -1;
			if (mm1_isupper && mm2_isupper) continue;
			if (mm1_islower && mm2_islower) continue;
			console.log(m1, m2, mm1_isupper, mm2_isupper, mm1_islower, mm2_islower);
			let ismatch = true;
			for (let x = 0; x < mm1[0].length; x++) {
				if (!ismatch) continue;
				for (let y = 0; y < mm1.length; y++) {
					if (!ismatch) continue;
					if ((mm1[y][x] === '#' && mm2[y][x] === '#')) { 
						console.log(x, y);
						ismatch = false;
					}
				}
			}
			console.log('match', ismatch);
			if (ismatch) sum++;
		}
	}
	console.log('Result 1', sum);
}
