class MyHashSet {
    constructor() {
        this.data = new Set();
    }

    add(key) {
        this.data.add(key);
    }

    remove(key) {
        this.data.delete(key);
    }

    contains(key) {
        return this.data.has(key);
    }
}