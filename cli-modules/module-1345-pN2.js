var pN2 = E((SR5, lN2) => {
    var dN2 = Symbol("kDone"),
        DF0 = Symbol("kRun");
    class cN2 {
        constructor(A) {
            this[dN2] = () => {
                this.pending--, this[DF0]()
            }, this.concurrency = A || 1 / 0, this.jobs = [], this.pending = 0
        }
        add(A) {
            this.jobs.push(A), this[DF0]()
        } [DF0]() {
            if (this.pending === this.concurrency) return;
            if (this.jobs.length) {
                let A = this.jobs.shift();
                this.pending++, A(this[dN2])
            }
        }
    }
    lN2.exports = cN2
});