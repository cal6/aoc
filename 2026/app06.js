import fs from 'fs';
import { Node, Graph } from "fast-graph";

let data = fs.readFileSync('data06.txt').toString('utf8').split("\n").map(n => { return n.split('-'); }).map(n => { return [n[0], n[1].split(',')]; });

const graph = new Graph({weighted: true});

const nodes = {};

data.map(r => {
	const a = nodes[r[0]] || new Node(r[0]);
	if (!nodes[r[0]]) nodes[r[0]] = a;
	graph.addNode(a);
	r[1].map(n => { 
		const b = nodes[n] || new Node(n);
		if (!nodes[n]) { nodes[n] = b; graph.addNode(b); }
		graph.addEdge(a, b, 1);
		graph.addEdge(b, a, 1);
	});
});

{
	let res = 0;
	let corners = [];
	for (let key in nodes) {
		let neighbours = graph.getNeighbors(nodes[key]);
		if (neighbours.length === 2) corners.push(graph.dijkstra(nodes[key]));
	}
	for (let key in nodes) {
		if (corners[0][key] === corners[1][key] && corners[1][key] === corners[2][key] && corners[2][key] === corners[3][key]) res = key;
	}
	console.log('Star 1', res);
}

{
	let transformed = {1: [47,30], 2: [29,59], 3: [56,35]};
	let target = '2026';
	let size = 41;
	let picked = new Set();
	const findNeighbour = (x, y, n1, n2) => {
		let ne = 4; 
		if (x === 0 || y === 0 || x === size-1 || y === size-1) ne = 3;
		if ((x === 0 && y === 0) || (x === 0 && y === size-1) || (x === size-1 && y === 0) || (x === size-1 && y === size-1)) ne = 2;
		let candidate;
		for (let key in nodes) {
			if (picked.has(key)) continue;
			const node = nodes[key];
			if (node.incomingNeighbors.length !== ne) continue;
			if ((!n1 || (n1 && node.incomingNeighbors.indexOf(n1) > -1)) && (!n2 || (n2 && node.incomingNeighbors.indexOf(n2) > -1))) {
				candidate = key;
			}
		}
		return candidate;
	}
	function getAffineMatrix(oa, ob) {
	  const sharedIds = Object.keys(oa).filter(id => id in ob);
	  const [[x1, y1], [x2, y2], [x3, y3]] = sharedIds.slice(0, 3).map(id => oa[id]);
	  const [[u1, v1], [u2, v2], [u3, v3]] = sharedIds.slice(0, 3).map(id => ob[id]);
	  const det = x1 * (y2 - y3) - y1 * (x2 - x3) + (x2 * y3 - x3 * y2);
	  if (Math.abs(det) < 1e-10) {
	    throw new Error("Reference points are collinear; cannot compute a unique affine matrix.");
	  }
	  const a  = (u1 * (y2 - y3) - y1 * (u2 - u3) + (u2 * y3 - u3 * y2)) / det;
	  const b  = (x1 * (u2 - u3) - u1 * (x2 - x3) + (x2 * u3 - x3 * u2)) / det;
	  const tx = (x1 * (y2 * u3 - y3 * u2) - y1 * (x2 * u3 - x3 * u2) + u1 * (x2 * y3 - x3 * y2)) / det;
	  const c  = (v1 * (y2 - y3) - y1 * (v2 - v3) + (v2 * y3 - v3 * y2)) / det;
	  const d  = (x1 * (v2 - v3) - v1 * (x2 - x3) + (x2 * v3 - x3 * v2)) / det;
	  const ty = (x1 * (y2 * v3 - y3 * v2) - y1 * (x2 * v3 - x3 * v2) + v1 * (x2 * y3 - x3 * y2)) / det;
	  return [
	    [a, b, tx],
	    [c, d, ty]
	  ];
	}
	function transformPoint(matrix, p) {
	  const [[a, b, tx], [c, d, ty]] = matrix;
	  return [
	    a * p[0] + b * p[0] + tx,
	    c * p[0] + d * p[1] + ty
	  ];
	}
	let res = 0, pins = {}, fin;
	let matrix = Array.from({ length: size }, () => ( Array.from({ length: size }, () => '')));
	for (let key in nodes) {
		let neighbours = graph.getNeighbors(nodes[key]);
		if (neighbours.length === 2) { matrix[0][0] = key; picked.add(key); if (key < 4) pins[key] = [0, 0]; break; }
	}
	for (let y = 0; y < size; y++) {
		for (let x = 0; x < size; x++) {
			if (y === 0 && x === 0) continue;
			let neighbour = findNeighbour(x, y, matrix[x-1] ? matrix[x-1][y] : null, matrix[x][y-1]);
			picked.add(neighbour);
			matrix[x][y] = neighbour;
			if (neighbour < 4) pins[neighbour] = [x, y];
			if (neighbour === target) fin = [x,y];
		}
	}
	const tmatrix = getAffineMatrix(pins, transformed);
	const fintransformed = transformPoint(tmatrix, fin);
	res = fintransformed.join(',')
	console.log('Star 2', res);
}



