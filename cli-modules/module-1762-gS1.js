var gS1 = E((A9B, B9B) => {
    (function() {
        var A, B, Q, Z, D, G, F, I, Y = {}.hasOwnProperty;
        ({
            isObject: I,
            isFunction: F,
            getValue: G
        } = $M()), D = hC(), A = EG(), B = CK0(), Z = hS1(), B9B.exports = Q = function() {
            class W extends D {
                constructor(J, X, V) {
                    var K, C, H, z;
                    super(J);
                    if (X == null) throw new Error("Missing element name. " + this.debugInfo());
                    if (this.name = this.stringify.name(X), this.type = A.Element, this.attribs = {}, this.schemaTypeInfo = null, V != null) this.attribute(V);
                    if (J.type === A.Document) {
                        if (this.isRoot = !0, this.documentObject = J, J.rootObject = this, J.children) {
                            z = J.children;
                            for (C = 0, H = z.length; C < H; C++)
                                if (K = z[C], K.type === A.DocType) {
                                    K.name = this.name;
                                    break
                                }
                        }
                    }
                }
                clone() {
                    var J, X, V, K;
                    if (V = Object.create(this), V.isRoot) V.documentObject = null;
                    V.attribs = {}, K = this.attribs;
                    for (X in K) {
                        if (!Y.call(K, X)) continue;
                        J = K[X], V.attribs[X] = J.clone()
                    }
                    return V.children = [], this.children.forEach(function(C) {
                        var H = C.clone();
                        return H.parent = V, V.children.push(H)
                    }), V
                }
                attribute(J, X) {
                    var V, K;
                    if (J != null) J = G(J);
                    if (I(J))
                        for (V in J) {
                            if (!Y.call(J, V)) continue;
                            K = J[V], this.attribute(V, K)
                        } else {
                            if (F(X)) X = X.apply();
                            if (this.options.keepNullAttributes && X == null) this.attribs[J] = new B(this, J, "");
                            else if (X != null) this.attribs[J] = new B(this, J, X)
                        }
                    return this
                }
                removeAttribute(J) {
                    var X, V, K;
                    if (J == null) throw new Error("Missing attribute name. " + this.debugInfo());
                    if (J = G(J), Array.isArray(J))
                        for (V = 0, K = J.length; V < K; V++) X = J[V], delete this.attribs[X];
                    else delete this.attribs[J];
                    return this
                }
                toString(J) {
                    return this.options.writer.element(this, this.options.writer.filterOptions(J))
                }
                att(J, X) {
                    return this.attribute(J, X)
                }
                a(J, X) {
                    return this.attribute(J, X)
                }
                getAttribute(J) {
                    if (this.attribs.hasOwnProperty(J)) return this.attribs[J].value;
                    else return null
                }
                setAttribute(J, X) {
                    throw new Error("This DOM method is not implemented." + this.debugInfo())
                }
                getAttributeNode(J) {
                    if (this.attribs.hasOwnProperty(J)) return this.attribs[J];
                    else return null
                }
                setAttributeNode(J) {
                    throw new Error("This DOM method is not implemented." + this.debugInfo())
                }
                removeAttributeNode(J) {
                    throw new Error("This DOM method is not implemented." + this.debugInfo())
                }
                getElementsByTagName(J) {
                    throw new Error("This DOM method is not implemented." + this.debugInfo())
                }
                getAttributeNS(J, X) {
                    throw new Error("This DOM method is not implemented." + this.debugInfo())
                }
                setAttributeNS(J, X, V) {
                    throw new Error("This DOM method is not implemented." + this.debugInfo())
                }
                removeAttributeNS(J, X) {
                    throw new Error("This DOM method is not implemented." + this.debugInfo())
                }
                getAttributeNodeNS(J, X) {
                    throw new Error("This DOM method is not implemented." + this.debugInfo())
                }
                setAttributeNodeNS(J) {
                    throw new Error("This DOM method is not implemented." + this.debugInfo())
                }
                getElementsByTagNameNS(J, X) {
                    throw new Error("This DOM method is not implemented." + this.debugInfo())
                }
                hasAttribute(J) {
                    return this.attribs.hasOwnProperty(J)
                }
                hasAttributeNS(J, X) {
                    throw new Error("This DOM method is not implemented." + this.debugInfo())
                }
                setIdAttribute(J, X) {
                    if (this.attribs.hasOwnProperty(J)) return this.attribs[J].isId;
                    else return X
                }
                setIdAttributeNS(J, X, V) {
                    throw new Error("This DOM method is not implemented." + this.debugInfo())
                }
                setIdAttributeNode(J, X) {
                    throw new Error("This DOM method is not implemented." + this.debugInfo())
                }
                getElementsByTagName(J) {
                    throw new Error("This DOM method is not implemented." + this.debugInfo())
                }
                getElementsByTagNameNS(J, X) {
                    throw new Error("This DOM method is not implemented." + this.debugInfo())
                }
                getElementsByClassName(J) {
                    throw new Error("This DOM method is not implemented." + this.debugInfo())
                }
                isEqualNode(J) {
                    var X, V, K;
                    if (!super.isEqualNode(J)) return !1;
                    if (J.namespaceURI !== this.namespaceURI) return !1;
                    if (J.prefix !== this.prefix) return !1;
                    if (J.localName !== this.localName) return !1;
                    if (J.attribs.length !== this.attribs.length) return !1;
                    for (X = V = 0, K = this.attribs.length - 1; 0 <= K ? V <= K : V >= K; X = 0 <= K ? ++V : --V)
                        if (!this.attribs[X].isEqualNode(J.attribs[X])) return !1;
                    return !0
                }
            }
            return Object.defineProperty(W.prototype, "tagName", {
                get: function() {
                    return this.name
                }
            }), Object.defineProperty(W.prototype, "namespaceURI", {
                get: function() {
                    return ""
                }
            }), Object.defineProperty(W.prototype, "prefix", {
                get: function() {
                    return ""
                }
            }), Object.defineProperty(W.prototype, "localName", {
                get: function() {
                    return this.name
                }
            }), Object.defineProperty(W.prototype, "id", {
                get: function() {
                    throw new Error("This DOM method is not implemented." + this.debugInfo())
                }
            }), Object.defineProperty(W.prototype, "className", {
                get: function() {
                    throw new Error("This DOM method is not implemented." + this.debugInfo())
                }
            }), Object.defineProperty(W.prototype, "classList", {
                get: function() {
                    throw new Error("This DOM method is not implemented." + this.debugInfo())
                }
            }), Object.defineProperty(W.prototype, "attributes", {
                get: function() {
                    if (!this.attributeMap || !this.attributeMap.nodes) this.attributeMap = new Z(this.attribs);
                    return this.attributeMap
                }
            }), W
        }.call(this)
    }).call(A9B)
});