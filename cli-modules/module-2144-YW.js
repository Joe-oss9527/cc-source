var YW = E((sL3, qkB) => {
    qkB.exports = yZ;
    var $kB = jL0(),
        Yf1 = yL0(),
        zkB = kL0(),
        O5 = RD();

    function yZ() {
        $kB.call(this), this.parentNode = null, this._nextSibling = this._previousSibling = this, this._index = void 0
    }
    var JK = yZ.ELEMENT_NODE = 1,
        _L0 = yZ.ATTRIBUTE_NODE = 2,
        Wf1 = yZ.TEXT_NODE = 3,
        RV8 = yZ.CDATA_SECTION_NODE = 4,
        OV8 = yZ.ENTITY_REFERENCE_NODE = 5,
        xL0 = yZ.ENTITY_NODE = 6,
        EkB = yZ.PROCESSING_INSTRUCTION_NODE = 7,
        UkB = yZ.COMMENT_NODE = 8,
        RF1 = yZ.DOCUMENT_NODE = 9,
        WU = yZ.DOCUMENT_TYPE_NODE = 10,
        ov = yZ.DOCUMENT_FRAGMENT_NODE = 11,
        vL0 = yZ.NOTATION_NODE = 12,
        bL0 = yZ.DOCUMENT_POSITION_DISCONNECTED = 1,
        fL0 = yZ.DOCUMENT_POSITION_PRECEDING = 2,
        hL0 = yZ.DOCUMENT_POSITION_FOLLOWING = 4,
        wkB = yZ.DOCUMENT_POSITION_CONTAINS = 8,
        gL0 = yZ.DOCUMENT_POSITION_CONTAINED_BY = 16,
        uL0 = yZ.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC = 32;
    yZ.prototype = Object.create($kB.prototype, {
        baseURI: {
            get: O5.nyi
        },
        parentElement: {
            get: function() {
                return this.parentNode && this.parentNode.nodeType === JK ? this.parentNode : null
            }
        },
        hasChildNodes: {
            value: O5.shouldOverride
        },
        firstChild: {
            get: O5.shouldOverride
        },
        lastChild: {
            get: O5.shouldOverride
        },
        isConnected: {
            get: function() {
                let A = this;
                while (A != null) {
                    if (A.nodeType === yZ.DOCUMENT_NODE) return !0;
                    if (A = A.parentNode, A != null && A.nodeType === yZ.DOCUMENT_FRAGMENT_NODE) A = A.host
                }
                return !1
            }
        },
        previousSibling: {
            get: function() {
                var A = this.parentNode;
                if (!A) return null;
                if (this === A.firstChild) return null;
                return this._previousSibling
            }
        },
        nextSibling: {
            get: function() {
                var A = this.parentNode,
                    B = this._nextSibling;
                if (!A) return null;
                if (B === A.firstChild) return null;
                return B
            }
        },
        textContent: {
            get: function() {
                return null
            },
            set: function(A) {}
        },
        innerText: {
            get: function() {
                return null
            },
            set: function(A) {}
        },
        _countChildrenOfType: {
            value: function(A) {
                var B = 0;
                for (var Q = this.firstChild; Q !== null; Q = Q.nextSibling)
                    if (Q.nodeType === A) B++;
                return B
            }
        },
        _ensureInsertValid: {
            value: function A(B, Q, Z) {
                var D = this,
                    G, F;
                if (!B.nodeType) throw new TypeError("not a node");
                switch (D.nodeType) {
                    case RF1:
                    case ov:
                    case JK:
                        break;
                    default:
                        O5.HierarchyRequestError()
                }
                if (B.isAncestor(D)) O5.HierarchyRequestError();
                if (Q !== null || !Z) {
                    if (Q.parentNode !== D) O5.NotFoundError()
                }
                switch (B.nodeType) {
                    case ov:
                    case WU:
                    case JK:
                    case Wf1:
                    case EkB:
                    case UkB:
                        break;
                    default:
                        O5.HierarchyRequestError()
                }
                if (D.nodeType === RF1) switch (B.nodeType) {
                    case Wf1:
                        O5.HierarchyRequestError();
                        break;
                    case ov:
                        if (B._countChildrenOfType(Wf1) > 0) O5.HierarchyRequestError();
                        switch (B._countChildrenOfType(JK)) {
                            case 0:
                                break;
                            case 1:
                                if (Q !== null) {
                                    if (Z && Q.nodeType === WU) O5.HierarchyRequestError();
                                    for (F = Q.nextSibling; F !== null; F = F.nextSibling)
                                        if (F.nodeType === WU) O5.HierarchyRequestError()
                                }
                                if (G = D._countChildrenOfType(JK), Z) {
                                    if (G > 0) O5.HierarchyRequestError()
                                } else if (G > 1 || G === 1 && Q.nodeType !== JK) O5.HierarchyRequestError();
                                break;
                            default:
                                O5.HierarchyRequestError()
                        }
                        break;
                    case JK:
                        if (Q !== null) {
                            if (Z && Q.nodeType === WU) O5.HierarchyRequestError();
                            for (F = Q.nextSibling; F !== null; F = F.nextSibling)
                                if (F.nodeType === WU) O5.HierarchyRequestError()
                        }
                        if (G = D._countChildrenOfType(JK), Z) {
                            if (G > 0) O5.HierarchyRequestError()
                        } else if (G > 1 || G === 1 && Q.nodeType !== JK) O5.HierarchyRequestError();
                        break;
                    case WU:
                        if (Q === null) {
                            if (D._countChildrenOfType(JK)) O5.HierarchyRequestError()
                        } else
                            for (F = D.firstChild; F !== null; F = F.nextSibling) {
                                if (F === Q) break;
                                if (F.nodeType === JK) O5.HierarchyRequestError()
                            }
                        if (G = D._countChildrenOfType(WU), Z) {
                            if (G > 0) O5.HierarchyRequestError()
                        } else if (G > 1 || G === 1 && Q.nodeType !== WU) O5.HierarchyRequestError();
                        break
                } else if (B.nodeType === WU) O5.HierarchyRequestError()
            }
        },
        insertBefore: {
            value: function A(B, Q) {
                var Z = this;
                Z._ensureInsertValid(B, Q, !0);
                var D = Q;
                if (D === B) D = B.nextSibling;
                return Z.doc.adoptNode(B), B._insertOrReplace(Z, D, !1), B
            }
        },
        appendChild: {
            value: function(A) {
                return this.insertBefore(A, null)
            }
        },
        _appendChild: {
            value: function(A) {
                A._insertOrReplace(this, null, !1)
            }
        },
        removeChild: {
            value: function A(B) {
                var Q = this;
                if (!B.nodeType) throw new TypeError("not a node");
                if (B.parentNode !== Q) O5.NotFoundError();
                return B.remove(), B
            }
        },
        replaceChild: {
            value: function A(B, Q) {
                var Z = this;
                if (Z._ensureInsertValid(B, Q, !1), B.doc !== Z.doc) Z.doc.adoptNode(B);
                return B._insertOrReplace(Z, Q, !0), Q
            }
        },
        contains: {
            value: function A(B) {
                if (B === null) return !1;
                if (this === B) return !0;
                return (this.compareDocumentPosition(B) & gL0) !== 0
            }
        },
        compareDocumentPosition: {
            value: function A(B) {
                if (this === B) return 0;
                if (this.doc !== B.doc || this.rooted !== B.rooted) return bL0 + uL0;
                var Q = [],
                    Z = [];
                for (var D = this; D !== null; D = D.parentNode) Q.push(D);
                for (D = B; D !== null; D = D.parentNode) Z.push(D);
                if (Q.reverse(), Z.reverse(), Q[0] !== Z[0]) return bL0 + uL0;
                D = Math.min(Q.length, Z.length);
                for (var G = 1; G < D; G++)
                    if (Q[G] !== Z[G])
                        if (Q[G].index < Z[G].index) return hL0;
                        else return fL0;
                if (Q.length < Z.length) return hL0 + gL0;
                else return fL0 + wkB
            }
        },
        isSameNode: {
            value: function A(B) {
                return this === B
            }
        },
        isEqualNode: {
            value: function A(B) {
                if (!B) return !1;
                if (B.nodeType !== this.nodeType) return !1;
                if (!this.isEqual(B)) return !1;
                for (var Q = this.firstChild, Z = B.firstChild; Q && Z; Q = Q.nextSibling, Z = Z.nextSibling)
                    if (!Q.isEqualNode(Z)) return !1;
                return Q === null && Z === null
            }
        },
        cloneNode: {
            value: function(A) {
                var B = this.clone();
                if (A)
                    for (var Q = this.firstChild; Q !== null; Q = Q.nextSibling) B._appendChild(Q.cloneNode(!0));
                return B
            }
        },
        lookupPrefix: {
            value: function A(B) {
                var Q;
                if (B === "" || B === null || B === void 0) return null;
                switch (this.nodeType) {
                    case JK:
                        return this._lookupNamespacePrefix(B, this);
                    case RF1:
                        return Q = this.documentElement, Q ? Q.lookupPrefix(B) : null;
                    case xL0:
                    case vL0:
                    case ov:
                    case WU:
                        return null;
                    case _L0:
                        return Q = this.ownerElement, Q ? Q.lookupPrefix(B) : null;
                    default:
                        return Q = this.parentElement, Q ? Q.lookupPrefix(B) : null
                }
            }
        },
        lookupNamespaceURI: {
            value: function A(B) {
                if (B === "" || B === void 0) B = null;
                var Q;
                switch (this.nodeType) {
                    case JK:
                        return O5.shouldOverride();
                    case RF1:
                        return Q = this.documentElement, Q ? Q.lookupNamespaceURI(B) : null;
                    case xL0:
                    case vL0:
                    case WU:
                    case ov:
                        return null;
                    case _L0:
                        return Q = this.ownerElement, Q ? Q.lookupNamespaceURI(B) : null;
                    default:
                        return Q = this.parentElement, Q ? Q.lookupNamespaceURI(B) : null
                }
            }
        },
        isDefaultNamespace: {
            value: function A(B) {
                if (B === "" || B === void 0) B = null;
                var Q = this.lookupNamespaceURI(null);
                return Q === B
            }
        },
        index: {
            get: function() {
                var A = this.parentNode;
                if (this === A.firstChild) return 0;
                var B = A.childNodes;
                if (this._index === void 0 || B[this._index] !== this) {
                    for (var Q = 0; Q < B.length; Q++) B[Q]._index = Q;
                    O5.assert(B[this._index] === this)
                }
                return this._index
            }
        },
        isAncestor: {
            value: function(A) {
                if (this.doc !== A.doc) return !1;
                if (this.rooted !== A.rooted) return !1;
                for (var B = A; B; B = B.parentNode)
                    if (B === this) return !0;
                return !1
            }
        },
        ensureSameDoc: {
            value: function(A) {
                if (A.ownerDocument === null) A.ownerDocument = this.doc;
                else if (A.ownerDocument !== this.doc) O5.WrongDocumentError()
            }
        },
        removeChildren: {
            value: O5.shouldOverride
        },
        _insertOrReplace: {
            value: function A(B, Q, Z) {
                var D = this,
                    G, F;
                if (D.nodeType === ov && D.rooted) O5.HierarchyRequestError();
                if (B._childNodes) {
                    if (G = Q === null ? B._childNodes.length : Q.index, D.parentNode === B) {
                        var I = D.index;
                        if (I < G) G--
                    }
                }
                if (Z) {
                    if (Q.rooted) Q.doc.mutateRemove(Q);
                    Q.parentNode = null
                }
                var Y = Q;
                if (Y === null) Y = B.firstChild;
                var W = D.rooted && B.rooted;
                if (D.nodeType === ov) {
                    var J = [0, Z ? 1 : 0],
                        X;
                    for (var V = D.firstChild; V !== null; V = X) X = V.nextSibling, J.push(V), V.parentNode = B;
                    var K = J.length;
                    if (Z) Yf1.replace(Y, K > 2 ? J[2] : null);
                    else if (K > 2 && Y !== null) Yf1.insertBefore(J[2], Y);
                    if (B._childNodes) {
                        J[0] = Q === null ? B._childNodes.length : Q._index, B._childNodes.splice.apply(B._childNodes, J);
                        for (F = 2; F < K; F++) J[F]._index = J[0] + (F - 2)
                    } else if (B._firstChild === Q) {
                        if (K > 2) B._firstChild = J[2];
                        else if (Z) B._firstChild = null
                    }
                    if (D._childNodes) D._childNodes.length = 0;
                    else D._firstChild = null;
                    if (B.rooted) {
                        B.modify();
                        for (F = 2; F < K; F++) B.doc.mutateInsert(J[F])
                    }
                } else {
                    if (Q === D) return;
                    if (W) D._remove();
                    else if (D.parentNode) D.remove();
                    if (D.parentNode = B, Z) {
                        if (Yf1.replace(Y, D), B._childNodes) D._index = G, B._childNodes[G] = D;
                        else if (B._firstChild === Q) B._firstChild = D
                    } else {
                        if (Y !== null) Yf1.insertBefore(D, Y);
                        if (B._childNodes) D._index = G, B._childNodes.splice(G, 0, D);
                        else if (B._firstChild === Q) B._firstChild = D
                    }
                    if (W) B.modify(), B.doc.mutateMove(D);
                    else if (B.rooted) B.modify(), B.doc.mutateInsert(D)
                }
            }
        },
        lastModTime: {
            get: function() {
                if (!this._lastModTime) this._lastModTime = this.doc.modclock;
                return this._lastModTime
            }
        },
        modify: {
            value: function() {
                if (this.doc.modclock) {
                    var A = ++this.doc.modclock;
                    for (var B = this; B; B = B.parentElement)
                        if (B._lastModTime) B._lastModTime = A
                }
            }
        },
        doc: {
            get: function() {
                return this.ownerDocument || this
            }
        },
        rooted: {
            get: function() {
                return !!this._nid
            }
        },
        normalize: {
            value: function() {
                var A;
                for (var B = this.firstChild; B !== null; B = A) {
                    if (A = B.nextSibling, B.normalize) B.normalize();
                    if (B.nodeType !== yZ.TEXT_NODE) continue;
                    if (B.nodeValue === "") {
                        this.removeChild(B);
                        continue
                    }
                    var Q = B.previousSibling;
                    if (Q === null) continue;
                    else if (Q.nodeType === yZ.TEXT_NODE) Q.appendData(B.nodeValue), this.removeChild(B)
                }
            }
        },
        serialize: {
            value: function() {
                if (this._innerHTML) return this._innerHTML;
                var A = "";
                for (var B = this.firstChild; B !== null; B = B.nextSibling) A += zkB.serializeOne(B, this);
                return A
            }
        },
        outerHTML: {
            get: function() {
                return zkB.serializeOne(this, {
                    nodeType: 0
                })
            },
            set: O5.nyi
        },
        ELEMENT_NODE: {
            value: JK
        },
        ATTRIBUTE_NODE: {
            value: _L0
        },
        TEXT_NODE: {
            value: Wf1
        },
        CDATA_SECTION_NODE: {
            value: RV8
        },
        ENTITY_REFERENCE_NODE: {
            value: OV8
        },
        ENTITY_NODE: {
            value: xL0
        },
        PROCESSING_INSTRUCTION_NODE: {
            value: EkB
        },
        COMMENT_NODE: {
            value: UkB
        },
        DOCUMENT_NODE: {
            value: RF1
        },
        DOCUMENT_TYPE_NODE: {
            value: WU
        },
        DOCUMENT_FRAGMENT_NODE: {
            value: ov
        },
        NOTATION_NODE: {
            value: vL0
        },
        DOCUMENT_POSITION_DISCONNECTED: {
            value: bL0
        },
        DOCUMENT_POSITION_PRECEDING: {
            value: fL0
        },
        DOCUMENT_POSITION_FOLLOWING: {
            value: hL0
        },
        DOCUMENT_POSITION_CONTAINS: {
            value: wkB
        },
        DOCUMENT_POSITION_CONTAINED_BY: {
            value: gL0
        },
        DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC: {
            value: uL0
        }
    })
});