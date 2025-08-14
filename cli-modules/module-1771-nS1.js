var nS1 = E((U9B, w9B) => {
    (function() {
        var A, B, Q, Z, D, G, F, I, Y;
        ({
            isObject: Y
        } = $M()), I = hC(), A = EG(), B = cS1(), Z = lS1(), Q = pS1(), D = iS1(), F = hS1(), w9B.exports = G = function() {
            class W extends I {
                constructor(J, X, V) {
                    var K, C, H, z;
                    super(J);
                    if (this.type = A.DocType, J.children) {
                        z = J.children;
                        for (C = 0, H = z.length; C < H; C++)
                            if (K = z[C], K.type === A.Element) {
                                this.name = K.name;
                                break
                            }
                    }
                    if (this.documentObject = J, Y(X))({
                        pubID: X,
                        sysID: V
                    } = X);
                    if (V == null)[V, X] = [X, V];
                    if (X != null) this.pubID = this.stringify.dtdPubID(X);
                    if (V != null) this.sysID = this.stringify.dtdSysID(V)
                }
                element(J, X) {
                    var V = new Q(this, J, X);
                    return this.children.push(V), this
                }
                attList(J, X, V, K, C) {
                    var H = new B(this, J, X, V, K, C);
                    return this.children.push(H), this
                }
                entity(J, X) {
                    var V = new Z(this, !1, J, X);
                    return this.children.push(V), this
                }
                pEntity(J, X) {
                    var V = new Z(this, !0, J, X);
                    return this.children.push(V), this
                }
                notation(J, X) {
                    var V = new D(this, J, X);
                    return this.children.push(V), this
                }
                toString(J) {
                    return this.options.writer.docType(this, this.options.writer.filterOptions(J))
                }
                ele(J, X) {
                    return this.element(J, X)
                }
                att(J, X, V, K, C) {
                    return this.attList(J, X, V, K, C)
                }
                ent(J, X) {
                    return this.entity(J, X)
                }
                pent(J, X) {
                    return this.pEntity(J, X)
                }
                not(J, X) {
                    return this.notation(J, X)
                }
                up() {
                    return this.root() || this.documentObject
                }
                isEqualNode(J) {
                    if (!super.isEqualNode(J)) return !1;
                    if (J.name !== this.name) return !1;
                    if (J.publicId !== this.publicId) return !1;
                    if (J.systemId !== this.systemId) return !1;
                    return !0
                }
            }
            return Object.defineProperty(W.prototype, "entities", {
                get: function() {
                    var J, X, V, K, C;
                    K = {}, C = this.children;
                    for (X = 0, V = C.length; X < V; X++)
                        if (J = C[X], J.type === A.EntityDeclaration && !J.pe) K[J.name] = J;
                    return new F(K)
                }
            }), Object.defineProperty(W.prototype, "notations", {
                get: function() {
                    var J, X, V, K, C;
                    K = {}, C = this.children;
                    for (X = 0, V = C.length; X < V; X++)
                        if (J = C[X], J.type === A.NotationDeclaration) K[J.name] = J;
                    return new F(K)
                }
            }), Object.defineProperty(W.prototype, "publicId", {
                get: function() {
                    return this.pubID
                }
            }), Object.defineProperty(W.prototype, "systemId", {
                get: function() {
                    return this.sysID
                }
            }), Object.defineProperty(W.prototype, "internalSubset", {
                get: function() {
                    throw new Error("This DOM method is not implemented." + this.debugInfo())
                }
            }), W
        }.call(this)
    }).call(U9B)
});