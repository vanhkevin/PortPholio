// JavaScript has no built-in heap, so JS solutions that need one end with this small class.
export const JS_HEAP = `// JS has no built-in heap: a small binary heap.
// compare(a, b) < 0 means a comes out before b.
class Heap {
    constructor(compare) {
        this.items = [];
        this.compare = compare;
    }

    size() {
        return this.items.length;
    }

    peek() {
        return this.items[0];
    }

    push(value) {
        const items = this.items;
        items.push(value);
        let i = items.length - 1;
        while (i > 0) {
            const parent = Math.floor((i - 1) / 2);
            if (this.compare(items[i], items[parent]) >= 0) {
                break;
            }
            [items[i], items[parent]] = [items[parent], items[i]];
            i = parent;
        }
    }

    pop() {
        const items = this.items;
        const top = items[0];
        const last = items.pop();
        if (items.length > 0) {
            items[0] = last;
            let i = 0;
            while (true) {
                const left = 2 * i + 1;
                const right = left + 1;
                let first = i;
                if (left < items.length && this.compare(items[left], items[first]) < 0) {
                    first = left;
                }
                if (right < items.length && this.compare(items[right], items[first]) < 0) {
                    first = right;
                }
                if (first === i) {
                    break;
                }
                [items[i], items[first]] = [items[first], items[i]];
                i = first;
            }
        }
        return top;
    }
}`
