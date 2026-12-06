const fs = require('fs');
let [input, flow] = fs.readFileSync('data24.txt').toString('utf8').split("\n\n").map(b => b.split("\n"));
input = input.map(r => r.split(': ')).map(rp => [rp[0], parseInt(rp[1], 10)]);
flow = flow.map(f => f.split(' ')).map(f => [f[0], f[1], f[2], f[4]]);


const getinput = (flow) => {
	let processed = {};
	let workinput = {};
	input.map(i => workinput[i[0]] = i[1]);
	let something = false;
	while (true) {
		let allworked = true;
		something = false;
		flow.map(mat => {
			let processed_z = Object.keys(workinput).map((key) => [key, workinput[key]]).filter(a => a[0].startsWith('z')).length;
			if (workinput[mat[0]] === undefined || workinput[mat[2]] === undefined) {
				allworked = false;
			} else if (processed[mat[3]]) {
				return;
			} else {
				something = true;
				workinput[mat[3]] = eval('(' + workinput[mat[0]] + (mat[1] === 'AND' ? ' & ' : mat[1] === 'OR' ? '|' : '^') + workinput[mat[2]] + ') >>> 0');
				processed[mat[3]] = true;
			}
		});
		if (allworked || !something) {
			break;
		}
	}
	return !something ? null : workinput;
}

{
	sum = 0;
	const result = getinput(flow);
	sum = parseInt(Object.keys(result).map((key) => [key, result[key]]).filter(a => a[0].startsWith('z')).sort((a, b) => a[0] > b[0] ? -1 : 1).map(r => r[1]).join(''), 2);
	console.log('Result 1', sum);
}

{
	sum = 0;
	for (let i = 0; i < flow.length; i++) {
		for (let j = i+1; j < 45; j++) {
			// console.log('Trying ['+i+','+j+']');
			const nflow = JSON.parse(JSON.stringify(flow));
			let b = nflow[i][3], a = nflow[j][3];
			nflow[i][3] = a;
			nflow[j][3] = b;
			const result = getinput(nflow);
			if (result) {
				let mismatched = 0;
				for (let i = 0; i < 45; i++) {
					if (result['x'+((i < 10) ? '+' : '') + i] & result['y'+((i < 10) ? '+' : '') + i] >>> 0 !== result['z'+((i < 10) ? '+' : '') + i]) {
						mismatched++;
						// console.log('Not a match ['+i+'] => x=['+result['x'+((i < 10) ? '+' : '') + i]+'], y=['+result['y'+((i < 10) ? '+' : '') + i]+'], z=['+result['z'+((i < 10) ? '+' : '') + i]+']');
					}
				}
				console.log('Mismatched ['+mismatched+']');
			}
		}
	}
	console.log('Result 2', sum);
}