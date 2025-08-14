var iS1 = E((z9B, E9B) => {
    (function() {
        var A, B, Q;
        Q = hC(), A = EG(), E9B.exports = B = function() {
            class Z extends Q {
                constructor(D, G, F) {
                    super(D);
                    if (G == null) throw new Error("Missing DTD notation name. " + this.debugInfo(G));
                    if (!F.pubID && !F.sysID) throw new Error("Public or system identifiers are required for an external entity. " + this.debugInfo(G));
                    if (this.name = this.stringify.name(G), this.type = A.NotationDeclaration, F.pubID != null) this.pubID = this.stringify.dtdPubID(F.pubID);
                    if (F.sysID != null) this.sysID = this.stringify.dtdSysID(F.sysID)
                }
                toString(D) {
                    return this.options.writer.dtdNotation(this, this.options.writer.filterOptions(D))
                }
            }
            return Object.defineProperty(Z.prototype, "publicId", {
                get: function() {
                    return this.pubID
                }
            }), Object.defineProperty(Z.prototype, "systemId", {
                get: function() {
                    return this.sysID
                }
            }), Z
        }.call(this)
    }).call(z9B)
});