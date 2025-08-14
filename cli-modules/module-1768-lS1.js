var lS1 = E((V9B, K9B) => {
    (function() {
        var A, B, Q, Z;
        ({
            isObject: Z
        } = $M()), Q = hC(), A = EG(), K9B.exports = B = function() {
            class D extends Q {
                constructor(G, F, I, Y) {
                    super(G);
                    if (I == null) throw new Error("Missing DTD entity name. " + this.debugInfo(I));
                    if (Y == null) throw new Error("Missing DTD entity value. " + this.debugInfo(I));
                    if (this.pe = !!F, this.name = this.stringify.name(I), this.type = A.EntityDeclaration, !Z(Y)) this.value = this.stringify.dtdEntityValue(Y), this.internal = !0;
                    else {
                        if (!Y.pubID && !Y.sysID) throw new Error("Public and/or system identifiers are required for an external entity. " + this.debugInfo(I));
                        if (Y.pubID && !Y.sysID) throw new Error("System identifier is required for a public external entity. " + this.debugInfo(I));
                        if (this.internal = !1, Y.pubID != null) this.pubID = this.stringify.dtdPubID(Y.pubID);
                        if (Y.sysID != null) this.sysID = this.stringify.dtdSysID(Y.sysID);
                        if (Y.nData != null) this.nData = this.stringify.dtdNData(Y.nData);
                        if (this.pe && this.nData) throw new Error("Notation declaration is not allowed in a parameter entity. " + this.debugInfo(I))
                    }
                }
                toString(G) {
                    return this.options.writer.dtdEntity(this, this.options.writer.filterOptions(G))
                }
            }
            return Object.defineProperty(D.prototype, "publicId", {
                get: function() {
                    return this.pubID
                }
            }), Object.defineProperty(D.prototype, "systemId", {
                get: function() {
                    return this.sysID
                }
            }), Object.defineProperty(D.prototype, "notationName", {
                get: function() {
                    return this.nData || null
                }
            }), Object.defineProperty(D.prototype, "inputEncoding", {
                get: function() {
                    return null
                }
            }), Object.defineProperty(D.prototype, "xmlEncoding", {
                get: function() {
                    return null
                }
            }), Object.defineProperty(D.prototype, "xmlVersion", {
                get: function() {
                    return null
                }
            }), D
        }.call(this)
    }).call(V9B)
});