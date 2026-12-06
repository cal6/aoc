const fs = require('fs');
let [checks, pages] = fs.readFileSync('data05.txt').toString('utf8').split("\n\n").map(r => r.split("\n").map(i => i.split(',').map(i => i.split('|').map(r => parseInt(r, 10)))));

const flatten = (arr) => {
	let ret = [];
	arr.map(i => { 
		let r = [];
		i.map(si => r.push(si[0]));
		ret.push(r);
	});
	return ret;
}

pages = flatten(pages);

const checkisvalid = (page) => {
	let isvalid = true;
	checks.map(check => {
		check = check[0];
		if (page.indexOf(check[0]) < 0 || page.indexOf(check[1]) < 0) return;
		if (page.indexOf(check[0]) > page.indexOf(check[1])) isvalid = false;
	})
	return isvalid;
}


{
	let sum = 0;
	let valids = [];
	pages.map(page => {
		if (checkisvalid(page)) valids.push(page)
	});
	valids.map(v => {
		sum += v[Math.floor(v.length/2)];
	})
	console.log('Result 1', sum);	
}

const makevalid = (page) => {
	while (true) {
		checks.map(rule => {
			rule = rule[0];
			const a = page.indexOf(rule[0]), b = page.indexOf(rule[1]);
			if (a < 0 || b < 0) return;
			if (a > b) { tmp = page[a]; page[a] = page[b]; page[b] = tmp; }
		});
		if (checkisvalid(page)) break;
	}
	return page;
}

{
	let sum = 0;
	let invalids = [];
	pages.map(page => {
		if (!checkisvalid(page)) invalids.push(makevalid(page));
	});
	invalids.map(v => {
		sum += v[Math.floor(v.length/2)];
	})
	console.log('Result 2', sum);	
}
