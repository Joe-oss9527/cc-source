var b_B = E((UM3, v_B) => {
    v_B.exports = x_B;
    var wM0 = bF1(),
        $M0 = zM0(),
        __B = RD();

    function TK8(A, B, Q) {
        if (Q) return $M0.next(A, B);
        else {
            if (A === B) return null;
            return $M0.previous(A, null)
        }
    }

    function y_B(A, B) {
        for (; B; B = B.parentNode)
            if (A === B) return !0;
        return !1
    }

    function k_B(A, B) {
        var Q, Z;
        Q = A._referenceNode, Z = A._pointerBeforeReferenceNode;
        while (!0) {
            if (Z === B) Z = !Z;
            else if (Q = TK8(Q, A._root, B), Q === null) return null;
            var D = A._internalFilter(Q);
            if (D === wM0.FILTER_ACCEPT) break
        }
        return A._referenceNode = Q, A._pointerBeforeReferenceNode = Z, Q
    }

    function x_B(A, B, Q) {
        if (!A || !A.nodeType) __B.NotSupportedError();
        this._root = A, this._referenceNode = A, this._pointerBeforeReferenceNode = !0, this._whatToShow = Number(B) || 0, this._filter = Q || null, this._active = !1, A.doc._attachNodeIterator(this)
    }
    Object.defineProperties(x_B.prototype, {
        root: {
            get: function A() {
                return this._root
            }
        },
        referenceNode: {
            get: function A() {
                return this._referenceNode
            }
        },
        pointerBeforeReferenceNode: {
            get: function A() {
                return this._pointerBeforeReferenceNode
            }
        },
        whatToShow: {
            get: function A() {
                return this._whatToShow
            }
        },
        filter: {
            get: function A() {
                return this._filter
            }
        },
        _internalFilter: {
            value: function A(B) {
                var Q, Z;
                if (this._active) __B.InvalidStateError();
                if (!(1 << B.nodeType - 1 & this._whatToShow)) return wM0.FILTER_SKIP;
                if (Z = this._filter, Z === null) Q = wM0.FILTER_ACCEPT;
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
        _preremove: {
            value: function A(B) {
                if (y_B(B, this._root)) return;
                if (!y_B(B, this._referenceNode)) return;
                if (this._pointerBeforeReferenceNode) {
                    var Q = B;
                    while (Q.lastChild) Q = Q.lastChild;
                    if (Q = $M0.next(Q, this.root), Q) {
                        this._referenceNode = Q;
                        return
                    }
                    this._pointerBeforeReferenceNode = !1
                }
                if (B.previousSibling === null) this._referenceNode = B.parentNode;
                else {
                    this._referenceNode = B.previousSibling;
                    var Z;
                    for (Z = this._referenceNode.lastChild; Z; Z = this._referenceNode.lastChild) this._referenceNode = Z
                }
            }
        },
        nextNode: {
            value: function A() {
                return k_B(this, !0)
            }
        },
        previousNode: {
            value: function A() {
                return k_B(this, !1)
            }
        },
        detach: {
            value: function A() {}
        },
        toString: {
            value: function A() {
                return "[object NodeIterator]"
            }
        }
    })
});