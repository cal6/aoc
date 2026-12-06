const fs = require('fs');


const m = fs.readFileSync('data04.txt').toString('utf8').split("\n");


const findCross = (s1, s2, s) => {
	let sum = 0;
	s1.map(n1 => {
		s2.map(n2 => {
			if (n1 !== NaN && n1 === n2) { sum = s ? sum + 1 : (sum ? sum * 2 : 1); }
		})
	});
	return sum;
}

{
	let sum = 0;
	m.map(r => {
		r = r.split(':')
		r = r[1].split('|');
		sum += findCross(r[0].trim().split(' ').map(n => parseInt(n, 10)), r[1].trim().split(' ').map(n => parseInt(n, 10)));
	})
	console.log('Result 1', sum);
}

{
	let sum = 0;
	let cards = new Array(m.length).fill(1);
	m.map((r, i) => {
		r = r.split(':')
		r = r[1].split('|');
		let crosses = findCross(r[0].trim().split(' ').map(n => parseInt(n, 10)), r[1].trim().split(' ').map(n => parseInt(n, 10)), true);
		for (let j = 1; j <= crosses; j++) {
			cards[i+j] += cards[i];
		}
	});
	cards.map(n => sum += n);
	console.log('Result 2', sum);
}