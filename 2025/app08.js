const fs = require('fs');
const graphlib = require('graphlib');

let g = new graphlib.Graph({directed: false});
let data = fs.readFileSync('data08.txt').toString('utf8').split("\n").map(r => r.split(',').map(i => parseInt(i, 10))).map(d => { g.setNode(d[0]+'-'+d[1]+'-'+d[2]); return [...d, d[0]+'-'+d[1]+'-'+d[2]]; });

let distances = [];

const calcdistances = (els) => {
	let mindist = 1e200, minels = null;
	for (let i = 0; i < els.length - 1; i++) {
		for (let j = i + 1; j < els.length; j++) {
			let el1 = els[i], el2 = els[j];
			let distance = Math.sqrt(Math.pow(el1[0]-el2[0], 2) + Math.pow(el1[1]-el2[1], 2) + Math.pow(el1[2]-el2[2], 2));
			distances.push({e: el1[3]+'+'+el2[3], d: distance});
		}
	}
}
calcdistances(data);
distances.sort((a, b) => a.d < b.d ? -1 : 1);


{
	let res = 1;
	for (let i = 0; i < 1000; i++) {
		const [a, b] = distances[i].e.split('+');
		g.setEdge(a, b, 1);
	}
	let out = graphlib.alg.components(g).map(i => i.length).sort((a, b) => a > b ? -1 : 1);
	out.slice(0, 3).map(n => { res *= n; })
	console.log('Star 1', res);
}

{
	let res = 0;
	for (let i = 1000; ; i++) {
		const [a, b] = distances[i].e.split('+');
		g.setEdge(a, b, 1);
		if (graphlib.alg.components(g).length === 1) {
			const [x1, y1, z1] = a.split('-').map(i => parseInt(i, 10));
			const [x2, y2, z2] = b.split('-').map(i => parseInt(i, 10));
			res = x1 * x2;
			break;
		}
	}
	console.log('Star 2', res);
}

