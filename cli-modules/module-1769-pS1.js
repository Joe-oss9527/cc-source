var pS1 = E((C9B, H9B) => {
    (function() {
        var A, B, Q;
        Q = hC(), A = EG(), H9B.exports = B = class Z extends Q {
            constructor(D, G, F) {
                super(D);
                if (G == null) throw new Error("Missing DTD element name. " + this.debugInfo());
                if (!F) F = "(#PCDATA)";
                if (Array.isArray(F)) F = "(" + F.join(",") + ")";
                this.name = this.stringify.name(G), this.type = A.ElementDeclaration, this.value = this.stringify.dtdElementValue(F)
            }
            toString(D) {
                return this.options.writer.dtdElement(this, this.options.writer.filterOptions(D))
            }
        }
    }).call(C9B)
});