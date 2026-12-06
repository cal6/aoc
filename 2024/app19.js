const fs = require('fs');
let [patterns, towels]  = fs.readFileSync('data19.txt').toString('utf8').split("\n\n");
patterns = patterns.split(',').map(s => s.trim()).sort((a, b) => a.length < b.length ? -1 : 1);
towels = towels.split("\n");


class towel {
	t = null;
	resolved = false;
	segments = {};
	chains = [];
	constructor(t) {
		this.t = t;
	}
	resolve(idx, matched) {
		let that = this;
		if (idx === 0) {
			console.log('Finished one option ['+matched.join('-')+']')
			this.chains.push({seq: matched.join('-'), count: 1});
			this.resolved = true;
			return;
		}
		patterns.map(pattern => {
			if (that.t.substr(idx-pattern.length, pattern.length) === pattern) {
				let found = false;
				this.chains.map(chain => {
					if (chain.seq === matched.join('-')) {
						found = true;
						chain.count++;
					}
				});
				if (!found) {
					that.resolve(idx-pattern.length, matched.concat([pattern]));
				}
			}
		});
	}
}

let objs = [];
towels.map(t => {
	console.log('--- start with ['+t+'] ---')
	tow = new towel(t);
	tow.resolve(t.length, []);
	console.log(tow);
	objs.push(tow);
})

{
	let sum = 0;
	objs.map(o => { sum += o.resolved ? 1 : 0 })
	console.log('Result 1', sum);
}

{
	let sum = 0;
	objs.map(o => { sum += o.ways })
	console.log('Result 2', sum);
}
