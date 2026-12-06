const fs = require('fs');
let data  = fs.readFileSync('data17.txt').toString('utf8').split("\n");

{
	let sum = 0;
	let a = parseInt(data[0].match(/[0-9]+$/)[0], 10);
	let b = parseInt(data[1].match(/[0-9]+$/)[0], 10);
	let c = parseInt(data[2].match(/[0-9]+$/)[0], 10);
	let program = data[4].split(': ')[1].split(',').map(n => parseInt(n, 10));
	let pos = 0;
	let output = [];
	while (true) {
		if (pos >= program.length) break;
		opcode = program[pos];
		pos++;
		if (opcode === 0) { // divide to a
			let denom = program[pos] < 4 ? program[pos] : program[pos] === 4 ? a : program[pos] === 5 ? b : program[pos] === 6 ? c : 'unknown';
			a = Math.floor(a / Math.pow(2, denom));
			pos++;
		} else if (opcode === 1) { // xor b
			b = b ^ program[pos];
			pos++;
		} else if (opcode === 2) { // mod 8
			let denom = program[pos] < 4 ? program[pos] : program[pos] === 4 ? a : program[pos] === 5 ? b : program[pos] === 6 ? c : 'unknown';
			b = denom % 8;
			pos++;
		} else if (opcode === 3) { // jump if a != 0
			if (a === 0) {
				pos++
			} else {
				pos = program[pos];
			}
		} else if (opcode === 4) { // xor b c
			b = b ^ c;
			pos++;
		} else if (opcode === 5) { // mod 8 output
			let denom = program[pos] < 4 ? program[pos] : program[pos] === 4 ? a : program[pos] === 5 ? b : program[pos] === 6 ? c : 'unknown';
			output.push(denom % 8);
			pos++;
		} else if (opcode === 6) { // divide to b
			let denom = program[pos] < 4 ? program[pos] : program[pos] === 4 ? a : program[pos] === 5 ? b : program[pos] === 6 ? c : 'unknown';
			b = Math.floor(a / Math.pow(2, denom));
			pos++;
		} else if (opcode === 7) { // divide to c
			let denom = program[pos] < 4 ? program[pos] : program[pos] === 4 ? a : program[pos] === 5 ? b : program[pos] === 6 ? c : 'unknown';
			c = Math.floor(a / Math.pow(2, denom));
			pos++;
		} else {
			throw new Exception('Unknown input');
		}
	}
	console.log('Result 1', output.join(','));	
}

{
	let sum = 1;
	let b = parseInt(data[1].match(/[0-9]+$/)[0], 10);
	let c = parseInt(data[2].match(/[0-9]+$/)[0], 10);
	let program = data[4].split(': ')[1].split(',').map(n => parseInt(n, 10));
	let a, ina;
	for (let pro = program.length-1; pro >= 0; pro--) {
		curprogram = program[pro];
		for (ina = 1; ; ina += 1) {
			a = ina;
			let pos = 0;
			let output = [];
			while (true) {
				if (output.join(',') !== program.slice(0, output.length).join(',')) {
					// console.log(output.join(','), program.slice(0, output.length).join(','))
					break;
				}
				if (pos >= program.length) break;
				opcode = program[pos];
				pos++;
				if (opcode === 0) { // divide to a
					let denom = program[pos] < 4 ? program[pos] : program[pos] === 4 ? a : program[pos] === 5 ? b : program[pos] === 6 ? c : 'unknown';
					a = Math.floor(a / Math.pow(2, denom));
					pos++;
				} else if (opcode === 1) { // xor b
					b = b ^ program[pos];
					pos++;
				} else if (opcode === 2) { // mod 8
					let denom = program[pos] < 4 ? program[pos] : program[pos] === 4 ? a : program[pos] === 5 ? b : program[pos] === 6 ? c : 'unknown';
					b = denom % 8;
					pos++;
				} else if (opcode === 3) { // jump if a != 0
					if (a === 0) {
						pos++
					} else {
						pos = program[pos];
					}
				} else if (opcode === 4) { // xor b c
					b = b ^ c;
					pos++;
				} else if (opcode === 5) { // mod 8 output
					let denom = program[pos] < 4 ? program[pos] : program[pos] === 4 ? a : program[pos] === 5 ? b : program[pos] === 6 ? c : 'unknown';
					output.push(denom % 8);
					pos++;
				} else if (opcode === 6) { // divide to b
					let denom = program[pos] < 4 ? program[pos] : program[pos] === 4 ? a : program[pos] === 5 ? b : program[pos] === 6 ? c : 'unknown';
					b = Math.floor(a / Math.pow(2, denom));
					pos++;
				} else if (opcode === 7) { // divide to c
					let denom = program[pos] < 4 ? program[pos] : program[pos] === 4 ? a : program[pos] === 5 ? b : program[pos] === 6 ? c : 'unknown';
					c = Math.floor(a / Math.pow(2, denom));
					pos++;
				} else {
					throw new Exception('Unknown input');
				}
			}
			if (output.join(',') === curprogram.toString()) { 
				sum *= ina;
				console.log('Winner ['+ina+']', output);
				break;
			}
		}
	}
	console.log('Result 1', sum);	
}
