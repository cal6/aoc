const fs = require('fs');
const nums = fs.readFileSync('data03.txt').toString('utf8').split("\n").join('');

const mul = (a, b) => {
	return a * b;
}

{
	let pows = nums.match(/mul\([0-9]{1,3},[0-9]{1,3}\)/g);
	let sum = 0;
	pows.map(pow => {
		sum += eval(pow);
	});
	console.log('Result 1', sum);	
}


{
	let out = '', add = true, goover = nums;
	while (true) {
		if (goover === '') break;
		if (goover.substr(0, 7) === "don't()") {
			goover = goover.substr(7);
			add = false;
		}
		if (goover.substr(0, 4) === "do()") {
			goover = goover.substr(4);
			add = true;
		}
		if (add) out += goover[0];
		goover = goover.substr(1);
	}
	let pows = out.match(/mul\([0-9]{1,3},[0-9]{1,3}\)/g);
	let sum = 0;
	pows.map(pow => {
		sum += eval(pow);
	});
	console.log('Result 2', sum);	
}