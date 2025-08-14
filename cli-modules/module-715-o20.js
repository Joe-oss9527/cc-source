var o20 = E((Ua) => {
    var fuQ = Ua && Ua.__extends || function() {
        var A = function(B, Q) {
            return A = Object.setPrototypeOf || {
                __proto__: []
            }
            instanceof Array && function(Z, D) {
                Z.__proto__ = D
            } || function(Z, D) {
                for (var G in D)
                    if (Object.prototype.hasOwnProperty.call(D, G)) Z[G] = D[G]
            }, A(B, Q)
        };
        return function(B, Q) {
            if (typeof Q !== "function" && Q !== null) throw new TypeError("Class extends value " + String(Q) + " is not a constructor or null");
            A(B, Q);

            function Z() {
                this.constructor = B
            }
            B.prototype = Q === null ? Object.create(Q) : (Z.prototype = Q.prototype, new Z)
        }
    }();
    Object.defineProperty(Ua, "__esModule", {
        value: !0
    });
    Ua.BehaviorSubject = void 0;
    var huQ = SY(),
        guQ = function(A) {
            fuQ(B, A);

            function B(Q) {
                var Z = A.call(this) || this;
                return Z._value = Q, Z
            }
            return Object.defineProperty(B.prototype, "value", {
                get: function() {
                    return this.getValue()
                },
                enumerable: !1,
                configurable: !0
            }), B.prototype._subscribe = function(Q) {
                var Z = A.prototype._subscribe.call(this, Q);
                return !Z.closed && Q.next(this._value), Z
            }, B.prototype.getValue = function() {
                var Q = this,
                    Z = Q.hasError,
                    D = Q.thrownError,
                    G = Q._value;
                if (Z) throw D;
                return this._throwIfClosed(), G
            }, B.prototype.next = function(Q) {
                A.prototype.next.call(this, this._value = Q)
            }, B
        }(huQ.Subject);
    Ua.BehaviorSubject = guQ
});