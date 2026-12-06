const fs = require('fs');
const { UndirectedGraph } = require('graphology');
const { bidirectional, dijkstra } = require('graphology-shortest-path');

let connections = fs.readFileSync('data23.txt').toString('utf8').split("\n").map(r => r.split('-'));


let g = new UndirectedGraph();
connections.map(c => {
	g.mergeEdge(c[0], c[1]);
});

const unique = (value, index, array) => {
	return array.indexOf(value) === index;
}

{
	sum = 0;
	let triplets = {};
	g.forEachEdge((e, a, s, t) => {
		const sn = g.neighbors(s);
		const tn = g.neighbors(t);
		const n = sn.filter(v => tn.includes(v));
		n.map(un => {
			let triplet = [s, t, un].sort();
			triplets[triplet.join('-')] = triplet;
		})
	})
	for (const [k, triplet] of Object.entries(triplets)) {
		let has = false;
		triplet.map(n => {
			if (n.startsWith('t')) has = true;
		})
		if (has) sum++;
	}
	console.log('Result 1', sum);
}

{
	sum = 0;
	let groups = [];
	g.forEachEdge((e, a, s, t) => {
		let connected = [s, t];
		const sn = g.neighbors(s);
		const tn = g.neighbors(t);
		const n = sn.filter(v => tn.includes(v));
		for (let i = 0; i < n.length - 1; i++) {
			for (let j = i+1; j < n.length; j++) {
				if (g.hasEdge(n[i], n[j])) connected.push(n[i], n[j]);
			}
		}
		connected = connected.filter(unique).sort();
		groups.push(connected.join(','));
	})
	groups.sort((a, b) => { return a.length > b.length ? -1 : 1});
	console.log(groups);
	console.log('Result 2', groups[0]);
}