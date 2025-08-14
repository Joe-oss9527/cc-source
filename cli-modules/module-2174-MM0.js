var MM0 = E((RM3, AxB) => {
    var t_B = lL0(),
        yK8 = If1().isApiWritable;
    AxB.exports = function(A, B, Q, Z) {
        var D = A.ctor;
        if (D) {
            var G = A.props || {};
            if (A.attributes)
                for (var F in A.attributes) {
                    var I = A.attributes[F];
                    if (typeof I !== "object" || Array.isArray(I)) I = {
                        type: I
                    };
                    if (!I.name) I.name = F.toLowerCase();
                    G[F] = t_B.property(I)
                }
            if (G.constructor = {
                    value: D,
                    writable: yK8
                }, D.prototype = Object.create((A.superclass || B).prototype, G), A.events) _K8(D, A.events);
            Q[A.name] = D
        } else D = B;
        return (A.tags || A.tag && [A.tag] || []).forEach(function(Y) {
            Z[Y] = D
        }), D
    };

    function e_B(A, B, Q, Z) {
        this.body = A, this.document = B, this.form = Q, this.element = Z
    }
    e_B.prototype.build = function() {
        return () => {}
    };

    function kK8(A, B, Q, Z) {
        var D = A.ownerDocument || Object.create(null),
            G = A.form || Object.create(null);
        A[B] = new e_B(Z, D, G, A).build()
    }

    function _K8(A, B) {
        var Q = A.prototype;
        B.forEach(function(Z) {
            Object.defineProperty(Q, "on" + Z, {
                get: function() {
                    return this._getEventHandler(Z)
                },
                set: function(D) {
                    this._setEventHandler(Z, D)
                }
            }), t_B.registerChangeHandler(A, "on" + Z, kK8)
        })
    }
});