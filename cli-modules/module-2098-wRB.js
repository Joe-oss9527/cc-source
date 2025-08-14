var wRB = E((AG3, URB) => {
    class b$ {
        constructor(A) {
            this.length = 0, this.entries = [], this.treeAdapter = A, this.bookmark = null
        }
        _getNoahArkConditionCandidates(A) {
            let B = [];
            if (this.length >= 3) {
                let Q = this.treeAdapter.getAttrList(A).length,
                    Z = this.treeAdapter.getTagName(A),
                    D = this.treeAdapter.getNamespaceURI(A);
                for (let G = this.length - 1; G >= 0; G--) {
                    let F = this.entries[G];
                    if (F.type === b$.MARKER_ENTRY) break;
                    let I = F.element,
                        Y = this.treeAdapter.getAttrList(I);
                    if (this.treeAdapter.getTagName(I) === Z && this.treeAdapter.getNamespaceURI(I) === D && Y.length === Q) B.push({
                        idx: G,
                        attrs: Y
                    })
                }
            }
            return B.length < 3 ? [] : B
        }
        _ensureNoahArkCondition(A) {
            let B = this._getNoahArkConditionCandidates(A),
                Q = B.length;
            if (Q) {
                let Z = this.treeAdapter.getAttrList(A),
                    D = Z.length,
                    G = Object.create(null);
                for (let F = 0; F < D; F++) {
                    let I = Z[F];
                    G[I.name] = I.value
                }
                for (let F = 0; F < D; F++)
                    for (let I = 0; I < Q; I++) {
                        let Y = B[I].attrs[F];
                        if (G[Y.name] !== Y.value) B.splice(I, 1), Q--;
                        if (B.length < 3) return
                    }
                for (let F = Q - 1; F >= 2; F--) this.entries.splice(B[F].idx, 1), this.length--
            }
        }
        insertMarker() {
            this.entries.push({
                type: b$.MARKER_ENTRY
            }), this.length++
        }
        pushElement(A, B) {
            this._ensureNoahArkCondition(A), this.entries.push({
                type: b$.ELEMENT_ENTRY,
                element: A,
                token: B
            }), this.length++
        }
        insertElementAfterBookmark(A, B) {
            let Q = this.length - 1;
            for (; Q >= 0; Q--)
                if (this.entries[Q] === this.bookmark) break;
            this.entries.splice(Q + 1, 0, {
                type: b$.ELEMENT_ENTRY,
                element: A,
                token: B
            }), this.length++
        }
        removeEntry(A) {
            for (let B = this.length - 1; B >= 0; B--)
                if (this.entries[B] === A) {
                    this.entries.splice(B, 1), this.length--;
                    break
                }
        }
        clearToLastMarker() {
            while (this.length) {
                let A = this.entries.pop();
                if (this.length--, A.type === b$.MARKER_ENTRY) break
            }
        }
        getElementEntryInScopeWithTagName(A) {
            for (let B = this.length - 1; B >= 0; B--) {
                let Q = this.entries[B];
                if (Q.type === b$.MARKER_ENTRY) return null;
                if (this.treeAdapter.getTagName(Q.element) === A) return Q
            }
            return null
        }
        getElementEntry(A) {
            for (let B = this.length - 1; B >= 0; B--) {
                let Q = this.entries[B];
                if (Q.type === b$.ELEMENT_ENTRY && Q.element === A) return Q
            }
            return null
        }
    }
    b$.MARKER_ENTRY = "MARKER_ENTRY";
    b$.ELEMENT_ENTRY = "ELEMENT_ENTRY";
    URB.exports = b$
});