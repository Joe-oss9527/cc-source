var zf1 = E((DM3, ikB) => {
    var BK8 = YW(),
        QK8 = yL0(),
        rL0 = function(A, B) {
            var Q = A.createDocumentFragment();
            for (var Z = 0; Z < B.length; Z++) {
                var D = B[Z],
                    G = D instanceof BK8;
                Q.appendChild(G ? D : A.createTextNode(String(D)))
            }
            return Q
        },
        ZK8 = {
            after: {
                value: function A() {
                    var B = Array.prototype.slice.call(arguments),
                        Q = this.parentNode,
                        Z = this.nextSibling;
                    if (Q === null) return;
                    while (Z && B.some(function(G) {
                            return G === Z
                        })) Z = Z.nextSibling;
                    var D = rL0(this.doc, B);
                    Q.insertBefore(D, Z)
                }
            },
            before: {
                value: function A() {
                    var B = Array.prototype.slice.call(arguments),
                        Q = this.parentNode,
                        Z = this.previousSibling;
                    if (Q === null) return;
                    while (Z && B.some(function(F) {
                            return F === Z
                        })) Z = Z.previousSibling;
                    var D = rL0(this.doc, B),
                        G = Z ? Z.nextSibling : Q.firstChild;
                    Q.insertBefore(D, G)
                }
            },
            remove: {
                value: function A() {
                    if (this.parentNode === null) return;
                    if (this.doc) {
                        if (this.doc._preremoveNodeIterators(this), this.rooted) this.doc.mutateRemove(this)
                    }
                    this._remove(), this.parentNode = null
                }
            },
            _remove: {
                value: function A() {
                    var B = this.parentNode;
                    if (B === null) return;
                    if (B._childNodes) B._childNodes.splice(this.index, 1);
                    else if (B._firstChild === this)
                        if (this._nextSibling === this) B._firstChild = null;
                        else B._firstChild = this._nextSibling;
                    QK8.remove(this), B.modify()
                }
            },
            replaceWith: {
                value: function A() {
                    var B = Array.prototype.slice.call(arguments),
                        Q = this.parentNode,
                        Z = this.nextSibling;
                    if (Q === null) return;
                    while (Z && B.some(function(G) {
                            return G === Z
                        })) Z = Z.nextSibling;
                    var D = rL0(this.doc, B);
                    if (this.parentNode === Q) Q.replaceChild(D, this);
                    else Q.insertBefore(D, Z)
                }
            }
        };
    ikB.exports = ZK8
});