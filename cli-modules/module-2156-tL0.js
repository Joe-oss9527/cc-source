var tL0 = E((FM3, rkB) => {
    rkB.exports = skB;
    var O01 = RD();

    function skB(A) {
        this.element = A
    }
    Object.defineProperties(skB.prototype, {
        length: {
            get: O01.shouldOverride
        },
        item: {
            value: O01.shouldOverride
        },
        getNamedItem: {
            value: function A(B) {
                return this.element.getAttributeNode(B)
            }
        },
        getNamedItemNS: {
            value: function A(B, Q) {
                return this.element.getAttributeNodeNS(B, Q)
            }
        },
        setNamedItem: {
            value: O01.nyi
        },
        setNamedItemNS: {
            value: O01.nyi
        },
        removeNamedItem: {
            value: function A(B) {
                var Q = this.element.getAttributeNode(B);
                if (Q) return this.element.removeAttribute(B), Q;
                O01.NotFoundError()
            }
        },
        removeNamedItemNS: {
            value: function A(B, Q) {
                var Z = this.element.getAttributeNodeNS(B, Q);
                if (Z) return this.element.removeAttributeNS(B, Q), Z;
                O01.NotFoundError()
            }
        }
    })
});