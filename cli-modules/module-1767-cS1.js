var cS1 = E((J9B, X9B) => {
    (function() {
        var A, B, Q;
        Q = hC(), A = EG(), X9B.exports = B = class Z extends Q {
            constructor(D, G, F, I, Y, W) {
                super(D);
                if (G == null) throw new Error("Missing DTD element name. " + this.debugInfo());
                if (F == null) throw new Error("Missing DTD attribute name. " + this.debugInfo(G));
                if (!I) throw new Error("Missing DTD attribute type. " + this.debugInfo(G));
                if (!Y) throw new Error("Missing DTD attribute default. " + this.debugInfo(G));
                if (Y.indexOf("#") !== 0) Y = "#" + Y;
                if (!Y.match(/^(#REQUIRED|#IMPLIED|#FIXED|#DEFAULT)$/)) throw new Error("Invalid default value type; expected: #REQUIRED, #IMPLIED, #FIXED or #DEFAULT. " + this.debugInfo(G));
                if (W && !Y.match(/^(#FIXED|#DEFAULT)$/)) throw new Error("Default value only applies to #FIXED or #DEFAULT. " + this.debugInfo(G));
                if (this.elementName = this.stringify.name(G), this.type = A.AttributeDeclaration, this.attributeName = this.stringify.name(F), this.attributeType = this.stringify.dtdAttType(I), W) this.defaultValue = this.stringify.dtdAttDefault(W);
                this.defaultValueType = Y
            }
            toString(D) {
                return this.options.writer.dtdAttList(this, this.options.writer.filterOptions(D))
            }
        }
    }).call(J9B)
});