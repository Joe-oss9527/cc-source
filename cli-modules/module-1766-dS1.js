var dS1 = E((Y9B, W9B) => {
    (function() {
        var A, B, Q, Z;
        ({
            isObject: Z
        } = $M()), Q = hC(), A = EG(), W9B.exports = B = class D extends Q {
            constructor(G, F, I, Y) {
                super(G);
                if (Z(F))({
                    version: F,
                    encoding: I,
                    standalone: Y
                } = F);
                if (!F) F = "1.0";
                if (this.type = A.Declaration, this.version = this.stringify.xmlVersion(F), I != null) this.encoding = this.stringify.xmlEncoding(I);
                if (Y != null) this.standalone = this.stringify.xmlStandalone(Y)
            }
            toString(G) {
                return this.options.writer.declaration(this, this.options.writer.filterOptions(G))
            }
        }
    }).call(Y9B)
});