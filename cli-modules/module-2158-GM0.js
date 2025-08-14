var GM0 = E((YM3, F_B) => {
    F_B.exports = G_B;
    var Z_B = YW(),
        CK8 = Od(),
        D_B = RD(),
        Q_B = D_B.HierarchyRequestError,
        HK8 = D_B.NotFoundError;

    function G_B() {
        Z_B.call(this)
    }
    G_B.prototype = Object.create(Z_B.prototype, {
        hasChildNodes: {
            value: function() {
                return !1
            }
        },
        firstChild: {
            value: null
        },
        lastChild: {
            value: null
        },
        insertBefore: {
            value: function(A, B) {
                if (!A.nodeType) throw new TypeError("not a node");
                Q_B()
            }
        },
        replaceChild: {
            value: function(A, B) {
                if (!A.nodeType) throw new TypeError("not a node");
                Q_B()
            }
        },
        removeChild: {
            value: function(A) {
                if (!A.nodeType) throw new TypeError("not a node");
                HK8()
            }
        },
        removeChildren: {
            value: function() {}
        },
        childNodes: {
            get: function() {
                if (!this._childNodes) this._childNodes = new CK8;
                return this._childNodes
            }
        }
    })
});