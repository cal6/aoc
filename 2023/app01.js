const fs = require('fs');




{
	const sums = fs.readFileSync('data01.txt').toString('utf8').split("\n").map(b => b.replace(/\D/g, "").split(''));
	let nums = [], sum = 0;
	sums.map(row => { nums.push(row[0] + row[row.length-1]); });
	nums.map(n => sum += parseInt(n, 10));
	console.log('Result 1', sum);
}


{
	const rplc = (r) => {
		r = r.replace(/one/g, "one1one");
		r = r.replace(/two/g, "two2two");
		r = r.replace(/three/g, "three3three");
		r = r.replace(/four/g, "four4four");
		r = r.replace(/five/g, "five5five");
		r = r.replace(/six/g, "six6six");
		r = r.replace(/seven/g, "seven7seven");
		r = r.replace(/eight/g, "eight8eight");
		r = r.replace(/nine/g, "nine9nine");
		return r;
	}
	const sums = fs.readFileSync('data01.txt').toString('utf8').split("\n").map(rplc).map(b => b.replace(/\D/g, "").split(''));
	let nums = [], sum = 0;
	sums.map(row => { nums.push(row[0] + row[row.length-1]); });
	nums.map(n => sum += parseInt(n, 10));
	console.log('Result 1', sum);
	console.log('Result 2', sums[0] + sums[1] + sums[2]);
}