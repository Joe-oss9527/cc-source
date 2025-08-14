var mS1 = E((F9B, I9B) => {
    (function() {
        var A, B, Q;
        A = EG(), B = h71(), I9B.exports = Q = class Z extends B {
            constructor(D, G) {
                super(D);
                if (G == null) throw new Error("Missing comment text. " + this.debugInfo());
                this.name = "#comment", this.type = A.Comment, this.value = this.stringify.comment(G)
            }
            clone() {
                return Object.create(this)
            }
            toString(D) {
                return this.options.writer.comment(this, this.options.writer.filterOptions(D))
            }
        }
    }).call(F9B)
});