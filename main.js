class HashMap {
	constructor(capacity = 16, load_factor = 0.75) {
		this.bs = Array.from({ length: capacity }, () => []);
		this.load_factor = load_factor;
		this.capacity = capacity;
		this.KeyCount = 0;
	}

	hash(key) {
		let hashCode = 0;

		const primeNumber = 31;
		for (let i = 0; i < key.length; i++) {
			hashCode =
				(primeNumber * hashCode + key.charCodeAt(i)) % this.capacity;
		}
		return hashCode;
	}

	set(key, value) {
		const hashCode = this.hash(key);
		const getBucket = this.bs[hashCode];
		for (let i = 0; i < getBucket.length; i++) {
			if (key === getBucket[i][0]) {
				getBucket[i] = [key, value];
				return;
			}
		}
		getBucket.push([key, value]);
		this.KeyCount++;

		const loadSize = this.load_factor * this.capacity;
		if (this.KeyCount > loadSize) {
			const previousBucket = structuredClone(this.bs);
			this.capacity *= 2;
			this.bs = Array.from({ length: this.capacity }, () => []);
			this.KeyCount = 0;

			for (let i = 0; i < previousBucket.length; i++) {
				for (let j = 0; j < previousBucket[i].length; j++) {
					const bucket = previousBucket[i][j];
					this.set(bucket[0], bucket[1]);
				}
			}
		}

		return;
	}
	get(key) {
		const hashCode = this.hash(key);
		const getBucket = this.bs[hashCode];

		for (let i = 0; i < getBucket.length; i++) {
			if (getBucket[i][0] === key) {
				return getBucket[i][1];
			}
		}
		return null;
	}
	has(key) {
		const prop = this.get(key);
		if (prop !== null) {
			return true;
		}
		return false;
	}
	remove(key) {
		const hasKey = this.has(key);

		if (hasKey) {
			const hashCode = this.hash(key);
			const getBucket = this.bs[hashCode];

			for (let i = 0; i < getBucket.length; i++) {
				if (getBucket[i][0] === key) {
					getBucket.splice(i, 1);
					this.KeyCount--;
					return true;
				}
			}
		}
		return false;
	}
	length() {
		return this.KeyCount;
	}
	clear() {
		this.bs = Array.from({ length: this.capacity }, () => []);
		this.KeyCount = 0;
	}
	keys() {
		const allKeysArr = [];

		for (let i = 0; i < this.bs.length; i++) {
			for (let j = 0; j < this.bs[i].length; j++) {
				const bucket = this.bs[i][j];
				allKeysArr.push(bucket[0]);
			}
		}
		return allKeysArr;
	}
	values() {
		const allValuesArr = [];

		for (let i = 0; i < this.bs.length; i++) {
			for (let j = 0; j < this.bs[i].length; j++) {
				const bucket = this.bs[i][j];
				allValuesArr.push(bucket[1]);
			}
		}
		return allValuesArr;
	}
	entries() {
		const allEntriesArr = [];

		for (let i = 0; i < this.bs.length; i++) {
			for (let j = 0; j < this.bs[i].length; j++) {
				const bucket = this.bs[i][j];
				allEntriesArr.push(bucket);
			}
		}
		return allEntriesArr;
	}
}

const test = new HashMap();
test.set('apple', 'red');
test.set('banana', 'yellow');
test.set('carrot', 'orange');
test.set('dog', 'brown');
test.set('elephant', 'gray');
test.set('frog', 'green');
test.set('grape', 'purple');
test.set('hat', 'black');
test.set('ice cream', 'white');
test.set('jacket', 'blue');
test.set('kite', 'pink');
test.set('lion', 'golden');

console.log(test.get('apple'));
test.set('moon', 'silver');
console.log(test.length());
console.log(test.capacity);
test.set('jacket', 'black');
console.log(test.values());

class HashSet extends HashMap {
	constructor() {
		super();
	}
	set(key) {
		super.set(key, true);
	}
	values() {
		throw new Error('HashSet does not support values()');
	}
	entries() {
		throw new Error('HashSet does not support entries()');
	}
}
const test1 = new HashSet();
test1.set('apple');
test1.set('banana');
test1.set('carrot');
test1.set('dog');
test1.set('elephant');
// console.log(test1.values());
// console.log(test1.entries());
console.log(test1.get('banana'));
console.log(test1.has('dog'));
console.log(test1.keys());
