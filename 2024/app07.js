const fs = require('fs');
let data = fs.readFileSync('data07.txt').toString('utf8').split("\n").map(r => r.split(": ").map(r => r.split(' ').map(i => parseInt(i, 10))));

{
	let sum = 0;
	data.map(r => {
		const iter = parseInt(new Array(r[1].length - 1).fill('1').join(''), 2);
		let added = false;
		let map = [];
		for (let i = 0; i <= iter; i++) {
			const map = i.toString(2).padStart(r[1].length - 1, '0').replace(/1/g, '*').replace(/0/g, '+').split('');
			let ssum = r[1][0];
			for (let i = 0; i < r[1].length-1; i++) {
				ssum = eval(ssum + map[i] + r[1][i+1]);
			}
			if (ssum === r[0][0] && !added) { sum += ssum; added = true; }
		}
	});
	console.log('Result 1', sum);	
}


{
	let sum = 0;
	data.map(r => {
		const iter = parseInt(new Array(r[1].length - 1).fill('1').join(''), 2);
		let added = false;
		let map = [];
		for (let i = 0; i <= iter; i++) {
			for (let j = 0; j <= iter; j++) {
				const map1 = i.toString(2).padStart(r[1].length - 1, '0').split('').map(a => parseInt(a, 10));
				const map2 = j.toString(2).padStart(r[1].length - 1, '0').split('').map(a => parseInt(a, 10));
				let map = [];
				map1.map((a, idx) => map.push(a+map2[idx]));
				let ssum = r[1][0];
				for (let i = 0; i < r[1].length-1; i++) {
					if (map[i] === 0) ssum += r[1][i+1];
					if (map[i] === 1) ssum *= r[1][i+1];
					if (map[i] === 2) ssum = parseInt(ssum.toString() + r[1][i+1].toString(), 10);
				}
				if (ssum === r[0][0] && !added) { sum += ssum; added = true; }
			}
		}
	});
	console.log('Result 2', sum);	
}
