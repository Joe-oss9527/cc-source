var j_B = E((EM3, S_B) => {
    S_B.exports = P_B;
    var OK8 = YW(),
        WW = bF1(),
        M_B = zM0(),
        T_B = RD(),
        EM0 = {
            first: "firstChild",
            last: "lastChild",
            next: "firstChild",
            previous: "lastChild"
        },
        UM0 = {
            first: "nextSibling",
            last: "previousSibling",
            next: "nextSibling",
            previous: "previousSibling"
        };

    function R_B(A, B) {
        var Q, Z, D, G, F;
        Z = A._currentNode[EM0[B]];
        while (Z !== null) {
            if (G = A._internalFilter(Z), G === WW.FILTER_ACCEPT) return A._currentNode = Z, Z;
            if (G === WW.FILTER_SKIP) {
                if (Q = Z[EM0[B]], Q !== null) {
                    Z = Q;
                    continue
                }
            }
            while (Z !== null) {
                if (F = Z[UM0[B]], F !== null) {
                    Z = F;
                    break
                }
                if (D = Z.parentNode, D === null || D === A.root || D === A._currentNode) return null;
                else Z = D
            }
        }
        return null
    }

    function O_B(A, B) {
        var Q, Z, D;
        if (Q = A._currentNode, Q === A.root) return null;
        while (!0) {
            D = Q[UM0[B]];
            while (D !== null) {
                if (Q = D, Z = A._internalFilter(Q), Z === WW.FILTER_ACCEPT) return A._currentNode = Q, Q;
                if (D = Q[EM0[B]], Z === WW.FILTER_REJECT || D === null) D = Q[UM0[B]]
            }
            if (Q = Q.parentNode, Q === null || Q === A.root) return null;
            if (A._internalFilter(Q) === WW.FILTER_ACCEPT) return null
        }
    }

    function P_B(A, B, Q) {
        if (!A || !A.nodeType) T_B.NotSupportedError();
        this._root = A, this._whatToShow = Number(B) || 0, this._filter = Q || null, this._active = !1, this._currentNode = A
    }
    Object.defineProperties(P_B.prototype, {
        root: {
            get: function() {
                return this._root
            }
        },
        whatToShow: {
            get: function() {
                return this._whatToShow
            }
        },
        filter: {
            get: function() {
                return this._filter
            }
        },
        currentNode: {
            get: function A() {
                return this._currentNode
            },
            set: function A(B) {
                if (!(B instanceof OK8)) throw new TypeError("Not a Node");
                this._currentNode = B
            }
        },
        _internalFilter: {
            value: function A(B) {
                var Q, Z;
                if (this._active) T_B.InvalidStateError();
                if (!(1 << B.nodeType - 1 & this._whatToShow)) return WW.FILTER_SKIP;
                if (Z = this._filter, Z === null) Q = WW.FILTER_ACCEPT;
                else {
                    this._active = !0;
                    try {
                        if (typeof Z === "function") Q = Z(B);
                        else Q = Z.acceptNode(B)
                    } finally {
                        this._active = !1
                    }
                }
                return +Q
            }
        },
        parentNode: {
            value: function A() {
                var B = this._currentNode;
                while (B !== this.root) {
                    if (B = B.parentNode, B === null) return null;
                    if (this._internalFilter(B) === WW.FILTER_ACCEPT) return this._currentNode = B, B
                }
                return null
            }
        },
        firstChild: {
            value: function A() {
                return R_B(this, "first")
            }
        },
        lastChild: {
            value: function A() {
                return R_B(this, "last")
            }
        },
        previousSibling: {
            value: function A() {
                return O_B(this, "previous")
            }
        },
        nextSibling: {
            value: function A() {
                return O_B(this, "next")
            }
        },
        previousNode: {
            value: function A() {
                var B, Q, Z, D;
                B = this._currentNode;
                while (B !== this._root) {
                    for (Z = B.previousSibling; Z; Z = B.previousSibling) {
                        if (B = Z, Q = this._internalFilter(B), Q === WW.FILTER_REJECT) continue;
                        for (D = B.lastChild; D; D = B.lastChild)
                            if (B = D, Q = this._internalFilter(B), Q === WW.FILTER_REJECT) break;
                        if (Q === WW.FILTER_ACCEPT) return this._currentNode = B, B
                    }
                    if (B === this.root || B.parentNode === null) return null;
                    if (B = B.parentNode, this._internalFilter(B) === WW.FILTER_ACCEPT) return this._currentNode = B, B
                }
                return null
            }
        },
        nextNode: {
            value: function A() {
                var B, Q, Z, D;
                B = this._currentNode, Q = WW.FILTER_ACCEPT;
                A: while (!0) {
                    for (Z = B.firstChild; Z; Z = B.firstChild)
                        if (B = Z, Q = this._internalFilter(B), Q === WW.FILTER_ACCEPT) return this._currentNode = B, B;
                        else if (Q === WW.FILTER_REJECT) break;
                    for (D = M_B.nextSkippingChildren(B, this.root); D; D = M_B.nextSkippingChildren(B, this.root))
                        if (B = D, Q = this._internalFilter(B), Q === WW.FILTER_ACCEPT) return this._currentNode = B, B;
                        else if (Q === WW.FILTER_SKIP) continue A;
                    return null
                }
            }
        },
        toString: {
            value: function A() {
                return "[object TreeWalker]"
            }
        }
    })
});