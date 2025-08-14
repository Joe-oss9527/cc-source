var aS1 = E(($9B, q9B) => {
    (function() {
        var A, B, Q;
        A = EG(), B = hC(), q9B.exports = Q = class Z extends B {
            constructor(D, G) {
                super(D);
                if (G == null) throw new Error("Missing raw text. " + this.debugInfo());
                this.type = A.Raw, this.value = this.stringify.raw(G)
            }
            clone() {
                return Object.create(this)
            }
            toString(D) {
                return this.options.writer.raw(this, this.options.writer.filterOptions(D))
            }
        }
    }).call($9B)
});