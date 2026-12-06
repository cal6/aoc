const fs = require('fs');
const nums = fs.readFileSync('data01.txt').toString('utf8').split("\n").map(n => n.split(/\ +/).map(d => { return parseInt(d, 10); }));
let nums1 = nums.map(n => { return n[0]; }).sort();
let nums2 = nums.map(n => { return n[1]; }).sort();


const countOccurrences = (arr, val) => arr.reduce((a, v) => (v === val ? a + 1 : a), 0);

{
	let dists = nums1.map((n, idx) => { return Math.abs(nums2[idx] - nums1[idx])});
	const sum = dists.reduce((partialSum, a) => partialSum + a, 0);
	console.log(dists);
	console.log('Result 1', sum);	
}


{
	let pows = [];
	nums1.map(n => {
		pows.push(n * countOccurrences(nums2, n));
	});
	const sum = pows.reduce((partialSum, a) => partialSum + a, 0);
	console.log('Result 2', sum);
}