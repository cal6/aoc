import fs  from 'fs';
import { findAllPath } from '@antv/algorithm';

let g = {nodes: [], edges: []};
let g2 = new Map();
let data = fs.readFileSync('data11.txt').toString('utf8').split("\n").map(r => r.split(':'));
let nodes = {};


const addnode = (n) => {
	if (nodes[n]) return;
	nodes[n] = n;
	g.nodes.push({id: n, label: n});
}

data.map(r => {
	addnode(r[0]);
	let dest = r[1].trim().split(' ');
	g2.set(r[0], dest);
	dest.map(d => {
		addnode(d);
		g.edges.push({source: r[0], target: d});
	})
});


function countPathsWithCache(graph, source, destination) {
    const cache = {}; 
    function dfs(currentNode) {
        if (currentNode in cache) {
            return cache[currentNode];
        }
        if (currentNode === destination) {
            cache[currentNode] = 1;
            return 1;
        }
        if (!graph.get(currentNode) || graph.get(currentNode).length === 0) {
             cache[currentNode] = 0;
             return 0;
        }
        let totalPathsFromHere = 0;
        for (const neighbor of graph.get(currentNode)) {
            totalPathsFromHere += dfs(neighbor);
        }
        cache[currentNode] = totalPathsFromHere;
        return totalPathsFromHere;
    }

    return dfs(source);
}

{
	let res = countPathsWithCache(g2, 'you', 'out');
	console.log('Star 1', res);
}


{
	let res = 0;
	let paths1_1 = countPathsWithCache(g2, 'svr', 'fft');
	let paths2_1 = countPathsWithCache(g2, 'fft', 'dac');
	let paths3_1 = countPathsWithCache(g2, 'dac', 'out');
	let paths1_2 = countPathsWithCache(g2, 'svr', 'dac');
	let paths2_2 = countPathsWithCache(g2, 'dac', 'fft');
	let paths3_2 = countPathsWithCache(g2, 'fft', 'out');
	res = paths1_1 * paths2_1 * paths3_1 + paths1_2 * paths2_2 * paths3_2;
	console.log('Star 2', res);
}

