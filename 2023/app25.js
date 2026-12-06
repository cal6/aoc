const fs = require('fs');

const data = fs.readFileSync('data25.txt').toString('utf8').split("\n").map(n => n.split(': '));
const dijkstra = require('../2021/node_modules/node-dijkstra/')
const graph = new dijkstra();

for (let row of data) {
	let dst = {}
	row[1].split(' ').map(p => {dst[p] = 1});
	graph.addNode(row[0], dst);
}
console.log(graph)



{
	let sum = 0;
	console.log('Result 1', sum);
}

{
	let sum = 0;
	console.log('Result 2', sum);

}
