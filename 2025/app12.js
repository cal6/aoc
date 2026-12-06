import fs  from 'fs';
let data = fs.readFileSync('data12.txt').toString('utf8').split("\n\n");
let shapes = [];
let areas = data[data.length-1].split("\n").map(n => n.split(': '));

for (let i = 0; i < data.length - 1; i++) {
	let rows = data[i].split("\n");
	rows.shift();
	shapes[i] = {shape: rows.join("\n"), shapeline: rows.join(''), shapelen: rows.join('').replace(/\./g, '').length};
}


{
	let res = 0;
	areas.map(r => {
		let [x, y] = r[0].split('x').map(n => parseInt(n, 10));
		let area = x * y;
		let shapenums = r[1].split(' ').map(n => parseInt(n, 10));
		let neededarea = 0;
		shapenums.map((shapenum, idx) => { neededarea += shapes[idx].shapelen * shapenum; });
		if (neededarea < area) res++;
	})
	console.log('Star 1', res);
}


{
	console.log('Star 2', 'N/A');
}

