const fs = require('fs');
let data = fs.readFileSync('data01.txt').toString('utf8').split("\n").map(n => parseInt(n, 10));

{
	let res = 1, nums = [];
	data.map(n => {
		let num = nums.find(k => k.n === n);
		if (!num) nums.push({n: n, c: 1}); else num.c++;
	});
	nums.sort((a, b) => a.c > b.c ? -1 : 1);
	for (let i = 0; i < 3; i++) res *= nums[i].n;
	console.log('Star 1', res);
}

{
	let res = 1, nums = [];
	data.map(n => {
		let num = nums.find(k => k.n === n);
		if (!num) nums.push({n: n, c: 1}); else num.c++;
	});
	nums.sort((a, b) => a.c < b.c ? -1 : 1);
	for (let i = 0; i < 3; i++) res *= nums[i].n;
	console.log('Star 1', res);
}