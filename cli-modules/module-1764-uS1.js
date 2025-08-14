var uS1 = E((D9B, G9B) => {
    (function() {
        var A, B, Q;
        A = EG(), Q = h71(), G9B.exports = B = class Z extends Q {
            constructor(D, G) {
                super(D);
                if (G == null) throw new Error("Missing CDATA text. " + this.debugInfo());
                this.name = "#cdata-section", this.type = A.CData, this.value = this.stringify.cdata(G)
            }
            clone() {
                return Object.create(this)
            }
            toString(D) {
                return this.options.writer.cdata(this, this.options.writer.filterOptions(D))
            }
        }
    }).call(D9B)
});