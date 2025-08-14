var nBB = E((pBB, iBB) => {
    (function() {
        var A, B, Q;
        B = mBB(), Q = lBB(), iBB.exports = A = function() {
            class Z {
                constructor() {
                    var D;
                    this.defaultParams = {
                        "canonical-form": !1,
                        "cdata-sections": !1,
                        comments: !1,
                        "datatype-normalization": !1,
                        "element-content-whitespace": !0,
                        entities: !0,
                        "error-handler": new B,
                        infoset: !0,
                        "validate-if-schema": !1,
                        namespaces: !0,
                        "namespace-declarations": !0,
                        "normalize-characters": !1,
                        "schema-location": "",
                        "schema-type": "",
                        "split-cdata-sections": !0,
                        validate: !1,
                        "well-formed": !0
                    }, this.params = D = Object.create(this.defaultParams)
                }
                getParameter(D) {
                    if (this.params.hasOwnProperty(D)) return this.params[D];
                    else return null
                }
                canSetParameter(D, G) {
                    return !0
                }
                setParameter(D, G) {
                    if (G != null) return this.params[D] = G;
                    else return delete this.params[D]
                }
            }
            return Object.defineProperty(Z.prototype, "parameterNames", {
                get: function() {
                    return new Q(Object.keys(this.defaultParams))
                }
            }), Z
        }.call(this)
    }).call(pBB)
});