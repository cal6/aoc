const fs = require('fs');
let numbers = fs.readFileSync('data22.txt').toString('utf8').split("\n").map(r => parseInt(r, 10));

const calc = (nn) => {
	let n = nn;
	nn *= 64;
	nn = (nn ^ n) >>> 0;
	n = nn;
	nn = nn % 16777216;
	n = nn;
	nn = Math.floor(nn / 32);
	nn = (nn ^ n) >>> 0;
	n = nn;
	nn = nn % 16777216;
	n = nn;
	nn *= 2048;
	nn = (nn ^ n) >>> 0;
	n = nn;
	nn = nn % 16777216;
	n = nn;
	return n;
}

{
	sum = 0;
	numbers.map(n => {
		for (let i = 0; i < 2000; i++) {
			n = calc(n);
		}
		sum += n;
	});
	console.log('Result 1', sum);
}

{
	sum = 0;
	numbers.map(n => {
		let price = pprice = n % 10, diff = 0;
		let maxprice = 0;
		let diffs = [0];
		let prices = [price];
		let nn = n;
		for (let i = 0; i < 9; i++) {
			nn = calc(nn);
			let price = nn % 10;
			diff = price - pprice;
			diffs.push(diff);
			prices.push(price);
			pprice = price;
			maxprice = Math.max(maxprice, price);
		}
		let bpindex = prices.indexOf(maxprice, 4);
		let seq = diffs.slice(bpindex-3, bpindex+1);
		console.log(n, bpindex, seq);
		sum += n;
	});
	console.log('Result 2', sum);
}