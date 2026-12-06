const fs = require('fs');
let codes = fs.readFileSync('data21.txt').toString('utf8').split("\n").map(r => r.split(""));
const { DirectedGraph } = require('graphology');
const { bidirectional, dijkstra } = require('graphology-shortest-path');
const { allSimplePaths } = require('graphology-simple-path');




let npgraph = new DirectedGraph();
npgraph.mergeEdge('0', 'A', {d: '>', weight: 3});
npgraph.mergeEdge('0', '2', {d: '^', weight: 1});
npgraph.mergeEdge('A', '0', {d: '<', weight: 4});
npgraph.mergeEdge('A', '3', {d: '^', weight: 1});
npgraph.mergeEdge('1', '2', {d: '>', weight: 3});
npgraph.mergeEdge('1', '4', {d: '^', weight: 1});
npgraph.mergeEdge('2', '1', {d: '<', weight: 4});
npgraph.mergeEdge('2', '3', {d: '>', weight: 3});
npgraph.mergeEdge('2', '5', {d: '^', weight: 1});
npgraph.mergeEdge('2', '0', {d: 'v', weight: 2});
npgraph.mergeEdge('3', '2', {d: '<', weight: 3});
npgraph.mergeEdge('3', '6', {d: '^', weight: 1});
npgraph.mergeEdge('3', 'A', {d: 'v', weight: 2});
npgraph.mergeEdge('4', '1', {d: 'v', weight: 2});
npgraph.mergeEdge('4', '5', {d: '>', weight: 3});
npgraph.mergeEdge('4', '7', {d: '^', weight: 1});
npgraph.mergeEdge('5', '2', {d: 'v', weight: 2});
npgraph.mergeEdge('5', '4', {d: '<', weight: 4});
npgraph.mergeEdge('5', '6', {d: '>', weight: 3});
npgraph.mergeEdge('5', '8', {d: '^', weight: 1});
npgraph.mergeEdge('6', '3', {d: 'v', weight: 2});
npgraph.mergeEdge('6', '5', {d: '<', weight: 4});
npgraph.mergeEdge('6', '9', {d: '^', weight: 1});
npgraph.mergeEdge('7', '4', {d: 'v', weight: 2});
npgraph.mergeEdge('7', '8', {d: '>', weight: 3});
npgraph.mergeEdge('8', '7', {d: '<', weight: 4});
npgraph.mergeEdge('8', '5', {d: 'v', weight: 2});
npgraph.mergeEdge('8', '9', {d: '>', weight: 3});
npgraph.mergeEdge('9', '8', {d: '<', weight: 4});
npgraph.mergeEdge('9', '6', {d: 'v', weight: 2});

let dgraph = new DirectedGraph();
dgraph.mergeEdge('<', 'v', {d: '>', weight: 3});
dgraph.mergeEdge('v', '<', {d: '<', weight: 4});
dgraph.mergeEdge('v', '>', {d: '>', weight: 3});
dgraph.mergeEdge('v', '^', {d: '^', weight: 1});
dgraph.mergeEdge('>', 'v', {d: '<', weight: 4});
dgraph.mergeEdge('>', 'A', {d: '^', weight: 1});
dgraph.mergeEdge('^', 'v', {d: 'v', weight: 2});
dgraph.mergeEdge('^', 'A', {d: '>', weight: 3});
dgraph.mergeEdge('A', '^', {d: '<', weight: 4});
dgraph.mergeEdge('A', '>', {d: 'v', weight: 2});

const sortpaths = (a, b) => {
	let turns1 = 0, turns2 = 0;
	for (let i = 1; i < a.length; i++) if (a[0] !== a[1]) turns1++;
	for (let i = 1; i < b.length; i++) if (b[0] !== b[1]) turns2++;
	return turns1 < turns2 ? -1 : 1;
}

const tomoves = (paths) => {
	let res = [];
	for (let idx = 0; idx < paths.length; idx++) {
		let d = '';
		let pe = paths[idx][0];
		for (let i = 1; i < paths[idx].length; i++) { d += npgraph.getEdgeAttribute(pe, paths[idx][i], 'd'); pe = paths[idx][i] }
		d += 'A';
		res.push(d);
	}
	return res;
}

const getnppath = (code) => {
	let d = '';
	code.map(p => {
		let paths = allSimplePaths(npgraph, pc, p);
		let pathsa = tomoves(paths);
		pathsa.sort((a, b) => a.length < b.length ? -1 : 1);
		pathsa = pathsa.filter(a => a.length === paths[0].length);
		d += pathsa[0].join('');
	});
	return d;
}


const getnppaths = (code) => {
	let o = [''];
	let pc = 'A';
	code.map(p => {
		let no = [];
		let paths = allSimplePaths(npgraph, pc, p);
		let pathsa = tomoves(paths);
		pathsa.sort((a, b) => { return a.length < b.length ? -1 : 1; });
		pathsa = pathsa.filter(a => a.length === pathsa[0].length);
		pathsa.map(path => {
			o.map(op => {
				no.push(op+path);
			});
		})
		pc = p;
		o = no;
	});
	return o;
}

const getdpaths = (code) => {
	let o = ['']
	let pc = 'A';
	code.map(p => {
		let no = [];
		let paths = allSimplePaths(dgraph, pc, p);
		paths.sort((a, b) => a.length < b.length ? -1 : 1);
		paths = paths.filter(a => a.length = paths[0].length);
		paths.map(path => {
			let d = ''; let pe = path[0]; for (let i = 1; i < path.length; i++) { d += dgraph.getEdgeAttribute(pe, path[i], 'd'); pe = path[i] } d += 'A';
			o.map(op => {
				no.push(op+d);
			});
		});
		o = no;
		pc = p;
	});
	return o;
}

{
	let sum = 0;
	codes.map(code => {
		console.log('--- ['+code.join('')+'] ---')
		let d1 = getnppaths(code);
		d1.map(d1a => {
			let d2 = getdpaths(d1a.split(''));
			d2.map(d2a => {
				console.log(d2a);
				let d3 = getdpaths(d2a.split(''));
				console.log(code, d3);
				process.exit();
			})
		});
		let d3 = getdpath(d2.split(''));
		console.log(d3);
		let num = parseInt(code.join(''), 10);
		console.log(d3.length, num)
		sum += d3.length * num;
	})
	console.log('Result 1', sum);
}


// <v<A>>^A<vA<A>>^AAvAA<^A>A<v<A>>^AAvA^A<vA>^AA<A>A<v<A>A>^AAAvA<^A>A
// v<A<AA>>^AvA<^A>Av<A<A>>^AvAA<^A>Av<<A>>^AAvA^Av<A>^AA<A>Av<A<A>>^AAAvA<^A>A