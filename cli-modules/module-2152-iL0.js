var iL0 = E((ZM3, gkB) => {
    var pL0 = RD();
    gkB.exports = hkB;

    function hkB(A, B) {
        this._getString = A, this._setString = B, this._length = 0, this._lastStringValue = "", this._update()
    }
    Object.defineProperties(hkB.prototype, {
        length: {
            get: function() {
                return this._length
            }
        },
        item: {
            value: function(A) {
                var B = N01(this);
                if (A < 0 || A >= B.length) return null;
                return B[A]
            }
        },
        contains: {
            value: function(A) {
                A = String(A);
                var B = N01(this);
                return B.indexOf(A) > -1
            }
        },
        add: {
            value: function() {
                var A = N01(this);
                for (var B = 0, Q = arguments.length; B < Q; B++) {
                    var Z = PF1(arguments[B]);
                    if (A.indexOf(Z) < 0) A.push(Z)
                }
                this._update(A)
            }
        },
        remove: {
            value: function() {
                var A = N01(this);
                for (var B = 0, Q = arguments.length; B < Q; B++) {
                    var Z = PF1(arguments[B]),
                        D = A.indexOf(Z);
                    if (D > -1) A.splice(D, 1)
                }
                this._update(A)
            }
        },
        toggle: {
            value: function A(B, Q) {
                if (B = PF1(B), this.contains(B)) {
                    if (Q === void 0 || Q === !1) return this.remove(B), !1;
                    return !0
                } else {
                    if (Q === void 0 || Q === !0) return this.add(B), !0;
                    return !1
                }
            }
        },
        replace: {
            value: function A(B, Q) {
                if (String(Q) === "") pL0.SyntaxError();
                B = PF1(B), Q = PF1(Q);
                var Z = N01(this),
                    D = Z.indexOf(B);
                if (D < 0) return !1;
                var G = Z.indexOf(Q);
                if (G < 0) Z[D] = Q;
                else if (D < G) Z[D] = Q, Z.splice(G, 1);
                else Z.splice(D, 1);
                return this._update(Z), !0
            }
        },
        toString: {
            value: function() {
                return this._getString()
            }
        },
        value: {
            get: function() {
                return this._getString()
            },
            set: function(A) {
                this._setString(A), this._update()
            }
        },
        _update: {
            value: function(A) {
                if (A) fkB(this, A), this._setString(A.join(" ").trim());
                else fkB(this, N01(this));
                this._lastStringValue = this._getString()
            }
        }
    });

    function fkB(A, B) {
        var Q = A._length,
            Z;
        A._length = B.length;
        for (Z = 0; Z < B.length; Z++) A[Z] = B[Z];
        for (; Z < Q; Z++) A[Z] = void 0
    }

    function PF1(A) {
        if (A = String(A), A === "") pL0.SyntaxError();
        if (/[ \t\r\n\f]/.test(A)) pL0.InvalidCharacterError();
        return A
    }

    function iV8(A) {
        var B = A._length,
            Q = Array(B);
        for (var Z = 0; Z < B; Z++) Q[Z] = A[Z];
        return Q
    }

    function N01(A) {
        var B = A._getString();
        if (B === A._lastStringValue) return iV8(A);
        var Q = B.replace(/(^[ \t\r\n\f]+)|([ \t\r\n\f]+$)/g, "");
        if (Q === "") return [];
        else {
            var Z = Object.create(null);
            return Q.split(/[ \t\r\n\f]+/g).filter(function(D) {
                var G = "$" + D;
                if (Z[G]) return !1;
                return Z[G] = !0, !0
            })
        }
    }
});