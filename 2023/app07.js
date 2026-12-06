const fs = require('fs');
const util = require('util');

const m = fs.readFileSync('data07.txt').toString('utf8').split("\n").map(r => r.split(' '));

const hasNum = (h, n, joker) => {
	let c = {};
	h.forEach(i => { 
		if (!c[i]) c[i] = 0; c[i]++; 
	});
	let jcount = 0;
	if (joker && c['J']) {
		jcount = c['J'];
	}
	for (const [k, i] of Object.entries(c)) { 
		if (i + (joker && k !== 'J' ? jcount : 0) >= n) { return k; }
	}
	return false;
}

const hasHouse = (h, joker) => {
	let a;
	if ((a = hasNum(h, 3, joker)) !== false) {
		h = h.filter(i => i !== a);
		if (joker) h = h.filter(i => i !== 'J');
		if (hasNum(h, 2, joker)) return true;
	}
	return false;
}

const hasPairs = (h, joker) => {
	let a;
	if ((a = hasNum(h, 2, joker)) !== false) {
		h = h.filter(i => i !== a);
		if (joker) h = h.filter(i => i !== 'J');
		if (hasNum(h, 2, joker)) return true;
	}
	return false;
}

const compareCards = (a, b, joker) => {
	let cardOrder = ['A', 'K', 'Q', 'J', 'T', '9', '8', '7', '6', '5', '4', '3', '2'];
	if (joker) {
		cardOrder = ['A', 'K', 'Q', 'T', '9', '8', '7', '6', '5', '4', '3', '2', 'J'];
	}
	return cardOrder.indexOf(a) < cardOrder.indexOf(b) ? -1 : 1;
}

const sortIfJoker = (joker) => {
	return function (a, b) {
		if (a[0][0] !== b[0][0]) return compareCards(a[0][0], b[0][0], joker);
		if (a[0][1] !== b[0][1]) return compareCards(a[0][1], b[0][1], joker);
		if (a[0][2] !== b[0][2]) return compareCards(a[0][2], b[0][2], joker);
		if (a[0][3] !== b[0][3]) return compareCards(a[0][3], b[0][3], joker);
		return                          compareCards(a[0][4], b[0][4], joker);
	}
}

const sortByHand = (a, joker) => {
	let types = new Array(7);
	const addToTypes = (t, v) => {
		if (!types[t]) types[t] = [];
		types[t].push(v);
	}
	a.forEach(h => {
		let h1 = parseInt(h[1]);
		let hand = h[0].split('');
		if (hasNum(hand, 5, joker))      addToTypes(0, [hand, h1]);
		else if (hasNum(hand, 4, joker)) addToTypes(1, [hand, h1]);
		else if (hasHouse(hand, joker))  addToTypes(2, [hand, h1]);
		else if (hasNum(hand, 3, joker)) addToTypes(3, [hand, h1]);
		else if (hasPairs(hand, joker))  addToTypes(4, [hand, h1]);
		else if (hasNum(hand, 2, joker)) addToTypes(5, [hand, h1]);
		else                             addToTypes(6, [hand, h1]);
	});
	types.forEach(t => { if (t) t.sort(sortIfJoker(joker)); });
	let r = [];
	types.forEach(t => { if (t) r = r.concat(t); });
	return r;
}

{
	let sum = 0;
	let n = sortByHand(m, false);
	n.reverse();
	n.forEach((a, idx) => {
		sum += (idx+1) * a[1];
	})
	console.log('Result 1', sum);
}

{
	let sum = 0;
	let n = sortByHand(m, true);
	n.reverse();
	n.forEach((a, idx) => {
		sum += (idx+1) * a[1];
	})
	console.log('Result 2', sum);
}





