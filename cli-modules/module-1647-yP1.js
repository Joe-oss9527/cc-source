var yP1 = E((km5, kr2) => {
    kr2.exports = bC;
    var jP1 = Pt();
    ((bC.prototype = Object.create(jP1.prototype)).constructor = bC).className = "Root";
    var iJ0 = Jx(),
        Sr2 = F$(),
        _C6 = Rt(),
        Vx = qI(),
        jr2, pJ0, Z71;

    function bC(A) {
        jP1.call(this, "", A), this.deferred = [], this.files = []
    }
    bC.fromJSON = function A(B, Q) {
        if (!Q) Q = new bC;
        if (B.options) Q.setOptions(B.options);
        return Q.addJSON(B.nested)
    };
    bC.prototype.resolvePath = Vx.path.resolve;
    bC.prototype.fetch = Vx.fetch;

    function yr2() {}
    bC.prototype.load = function A(B, Q, Z) {
        if (typeof Q === "function") Z = Q, Q = void 0;
        var D = this;
        if (!Z) return Vx.asPromise(A, D, B, Q);
        var G = Z === yr2;

        function F(K, C) {
            if (!Z) return;
            if (G) throw K;
            var H = Z;
            Z = null, H(K, C)
        }

        function I(K) {
            var C = K.lastIndexOf("google/protobuf/");
            if (C > -1) {
                var H = K.substring(C);
                if (H in Z71) return H
            }
            return null
        }

        function Y(K, C) {
            try {
                if (Vx.isString(C) && C.charAt(0) === "{") C = JSON.parse(C);
                if (!Vx.isString(C)) D.setOptions(C.options).addJSON(C.nested);
                else {
                    pJ0.filename = K;
                    var H = pJ0(C, D, Q),
                        z, $ = 0;
                    if (H.imports) {
                        for (; $ < H.imports.length; ++$)
                            if (z = I(H.imports[$]) || D.resolvePath(K, H.imports[$])) W(z)
                    }
                    if (H.weakImports) {
                        for ($ = 0; $ < H.weakImports.length; ++$)
                            if (z = I(H.weakImports[$]) || D.resolvePath(K, H.weakImports[$])) W(z, !0)
                    }
                }
            } catch (L) {
                F(L)
            }
            if (!G && !J) F(null, D)
        }

        function W(K, C) {
            if (K = I(K) || K, D.files.indexOf(K) > -1) return;
            if (D.files.push(K), K in Z71) {
                if (G) Y(K, Z71[K]);
                else ++J, setTimeout(function() {
                    --J, Y(K, Z71[K])
                });
                return
            }
            if (G) {
                var H;
                try {
                    H = Vx.fs.readFileSync(K).toString("utf8")
                } catch (z) {
                    if (!C) F(z);
                    return
                }
                Y(K, H)
            } else ++J, D.fetch(K, function(z, $) {
                if (--J, !Z) return;
                if (z) {
                    if (!C) F(z);
                    else if (!J) F(null, D);
                    return
                }
                Y(K, $)
            })
        }
        var J = 0;
        if (Vx.isString(B)) B = [B];
        for (var X = 0, V; X < B.length; ++X)
            if (V = D.resolvePath("", B[X])) W(V);
        if (G) return D;
        if (!J) F(null, D);
        return
    };
    bC.prototype.loadSync = function A(B, Q) {
        if (!Vx.isNode) throw Error("not supported");
        return this.load(B, Q, yr2)
    };
    bC.prototype.resolveAll = function A() {
        if (this.deferred.length) throw Error("unresolvable extensions: " + this.deferred.map(function(B) {
            return "'extend " + B.extend + "' in " + B.parent.fullName
        }).join(", "));
        return jP1.prototype.resolveAll.call(this)
    };
    var SP1 = /^[A-Z]/;

    function Pr2(A, B) {
        var Q = B.parent.lookup(B.extend);
        if (Q) {
            var Z = new iJ0(B.fullName, B.id, B.type, B.rule, void 0, B.options);
            if (Q.get(Z.name)) return !0;
            return Z.declaringField = B, B.extensionField = Z, Q.add(Z), !0
        }
        return !1
    }
    bC.prototype._handleAdd = function A(B) {
        if (B instanceof iJ0) {
            if (B.extend !== void 0 && !B.extensionField) {
                if (!Pr2(this, B)) this.deferred.push(B)
            }
        } else if (B instanceof Sr2) {
            if (SP1.test(B.name)) B.parent[B.name] = B.values
        } else if (!(B instanceof _C6)) {
            if (B instanceof jr2)
                for (var Q = 0; Q < this.deferred.length;)
                    if (Pr2(this, this.deferred[Q])) this.deferred.splice(Q, 1);
                    else ++Q;
            for (var Z = 0; Z < B.nestedArray.length; ++Z) this._handleAdd(B._nestedArray[Z]);
            if (SP1.test(B.name)) B.parent[B.name] = B
        }
    };
    bC.prototype._handleRemove = function A(B) {
        if (B instanceof iJ0) {
            if (B.extend !== void 0)
                if (B.extensionField) B.extensionField.parent.remove(B.extensionField), B.extensionField = null;
                else {
                    var Q = this.deferred.indexOf(B);
                    if (Q > -1) this.deferred.splice(Q, 1)
                }
        } else if (B instanceof Sr2) {
            if (SP1.test(B.name)) delete B.parent[B.name]
        } else if (B instanceof jP1) {
            for (var Z = 0; Z < B.nestedArray.length; ++Z) this._handleRemove(B._nestedArray[Z]);
            if (SP1.test(B.name)) delete B.parent[B.name]
        }
    };
    bC._configure = function(A, B, Q) {
        jr2 = A, pJ0 = B, Z71 = Q
    }
});