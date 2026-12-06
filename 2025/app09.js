import fs from 'fs';
import {Box, Point, Polygon} from '@flatten-js/core';
let data = fs.readFileSync('data09.txt').toString('utf8').split("\n").map(r => r.split(',').map(i => parseInt(i, 10)));


{
	let res = 0;
	for (let i = 0; i < data.length - 1; i++) {
		for (let j = i + 1; j < data.length; j++) {
			let area = (Math.max(data[i][0], data[j][0]) - Math.min(data[i][0], data[j][0]) + 1) * (Math.max(data[i][1], data[j][1]) - Math.min(data[i][1], data[j][1]) + 1);
			res = Math.max(res, area);
		}
	}
	console.log('Star 1', res);
}

{
	let res = 0, points = [];
	data.map(p => { points.push(new Point(p[0], p[1])); })
	let poly = new Polygon(points);

	for (let i = 0; i < data.length - 1; i++) {
		console.log('Pair ['+(i+1)+'] of ['+data.length+']')
		for (let j = i + 1; j < data.length; j++) {
			let [x1, x2] = [Math.min(data[i][0], data[j][0]), Math.max(data[i][0], data[j][0])];
			let [y1, y2] = [Math.min(data[i][1], data[j][1]), Math.max(data[i][1], data[j][1])];
			let area = (x2 - x1 + 1) * (y2 - y1 + 1);
			if (x1 === x2 || y1 === y2) continue;
			if (area <= res) continue;
			let box = new Box(x1, y1, x2, y2);
			if (poly.contains(box)) {
				res = Math.max(res, area);
				console.log('!!! new max', res);
			}

		}
	}
	console.log('Star 2', res);
}

