var rS1 = E((M9B, R9B) => {
    (function() {
        var A, B, Q;
        A = EG(), B = h71(), R9B.exports = Q = class Z extends B {
            constructor(D, G, F) {
                super(D);
                if (G == null) throw new Error("Missing instruction target. " + this.debugInfo());
                if (this.type = A.ProcessingInstruction, this.target = this.stringify.insTarget(G), this.name = this.target, F) this.value = this.stringify.insValue(F)
            }
            clone() {
                return Object.create(this)
            }
            toString(D) {
                return this.options.writer.processingInstruction(this, this.options.writer.filterOptions(D))
            }
            isEqualNode(D) {
                if (!super.isEqualNode(D)) return !1;
                if (D.target !== this.target) return !1;
                return !0
            }
        }
    }).call(M9B)
});