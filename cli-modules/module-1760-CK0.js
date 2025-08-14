var CK0 = E((rBB, oBB) => {
    (function() {
        var A, B, Q;
        A = EG(), Q = hC(), oBB.exports = B = function() {
            class Z {
                constructor(D, G, F) {
                    if (this.parent = D, this.parent) this.options = this.parent.options, this.stringify = this.parent.stringify;
                    if (G == null) throw new Error("Missing attribute name. " + this.debugInfo(G));
                    this.name = this.stringify.name(G), this.value = this.stringify.attValue(F), this.type = A.Attribute, this.isId = !1, this.schemaTypeInfo = null
                }
                clone() {
                    return Object.create(this)
                }
                toString(D) {
                    return this.options.writer.attribute(this, this.options.writer.filterOptions(D))
                }
                debugInfo(D) {
                    if (D = D || this.name, D == null) return "parent: <" + this.parent.name + ">";
                    else return "attribute: {" + D + "}, parent: <" + this.parent.name + ">"
                }
                isEqualNode(D) {
                    if (D.namespaceURI !== this.namespaceURI) return !1;
                    if (D.prefix !== this.prefix) return !1;
                    if (D.localName !== this.localName) return !1;
                    if (D.value !== this.value) return !1;
                    return !0
                }
            }
            return Object.defineProperty(Z.prototype, "nodeType", {
                get: function() {
                    return this.type
                }
            }), Object.defineProperty(Z.prototype, "ownerElement", {
                get: function() {
                    return this.parent
                }
            }), Object.defineProperty(Z.prototype, "textContent", {
                get: function() {
                    return this.value
                },
                set: function(D) {
                    return this.value = D || ""
                }
            }), Object.defineProperty(Z.prototype, "namespaceURI", {
                get: function() {
                    return ""
                }
            }), Object.defineProperty(Z.prototype, "prefix", {
                get: function() {
                    return ""
                }
            }), Object.defineProperty(Z.prototype, "localName", {
                get: function() {
                    return this.name
                }
            }), Object.defineProperty(Z.prototype, "specified", {
                get: function() {
                    return !0
                }
            }), Z
        }.call(this)
    }).call(rBB)
});