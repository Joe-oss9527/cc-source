var Y4B = E((An5, I4B) => {
    class F4B {
        constructor() {
            this.max = 1000, this.map = new Map
        }
        get(A) {
            let B = this.map.get(A);
            if (B === void 0) return;
            else return this.map.delete(A), this.map.set(A, B), B
        }
        delete(A) {
            return this.map.delete(A)
        }
        set(A, B) {
            if (!this.delete(A) && B !== void 0) {
                if (this.map.size >= this.max) {
                    let Z = this.map.keys().next().value;
                    this.delete(Z)
                }
                this.map.set(A, B)
            }
            return this
        }
    }
    I4B.exports = F4B
});