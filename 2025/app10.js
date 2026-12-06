import fs from 'fs';
import { solve } from "yalps";
let data = fs.readFileSync('data10.txt').toString('utf8').split("\n").map(r => r.split(' '));


function findOptimalXorSubset(numbers, target) {
    const queue = [[0, 0]]; 
    const visited = new Set([0]);
    while (queue.length > 0) {
        const [currentXor, count] = queue.shift();
        if (currentXor === target) {
            return count;
        }
        for (const num of numbers) {
            const nextXor = currentXor ^ num; // Calculate the next XOR combination
            if (!visited.has(nextXor)) {
                visited.add(nextXor);
                queue.push([nextXor, count + 1]);
            }
        }
    }
    console.log("Target not reachable", numbers, target);
    process.exit();
}

function pad(n, width, z) {
	z = z || '0';
	n = n + '';
	return n.length >= width ? n : new Array(width - n.length + 1).join(z) + n;
}

{
	let res = 0;
	data.map(r => {
		let endstate = parseInt(r[0].replace('[', '').replace(']', '').replace(/\./g, '0').replace(/#/g, '1').split('').map(n => parseInt(n, 10)).join(''), 2);
		let masks = r.slice(1, r.length-1).map(b => { 
			let m = Array(r[0].length-2).fill(0);
			b.replace('(', '').replace(')', '').split(',').map(n => parseInt(n, 10)).map(n => { m[n] = 1; });
			return parseInt(m.join(''), 2);
		});
		res += findOptimalXorSubset(masks, endstate);
	})
	console.log('Star 1', res);
}

{
	let res = 0;
	data.map((r, idx) => {
		let nb = r[0].length - 2;
		let model = {direction: 'minimize', objective: 'sum', variables: {}, constraints: {}, integers: []};
		r[r.length-1].replace('{', '').replace('}', '').split(',').map(n => parseInt(n, 10)).map((v, i) => {
			model['constraints']['b'+i] = {equal: v};
		});
		let masks = r.slice(1, r.length-1).map((b, i) => { 
			model['variables']['k'+i] = {sum: 1};
			model['integers'].push('k'+i);
			let nums = b.replace('(', '').replace(')', '').split(',').map(n => {
				model['variables']['k'+i]['b'+n] = 1;
				model['variables']['k'+i]['b'+n] = 1;
			});
		});
		let re = solve(model);
		re.variables.map(v => { res += v[1]; })
	})
	console.log('Star 2', res);
}

