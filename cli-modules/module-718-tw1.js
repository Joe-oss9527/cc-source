var tw1 = E(($a) => {
    var luQ = $a && $a.__extends || function() {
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
    Object.defineProperty($a, "__esModule", {
        value: !0
    });
    $a.AsyncSubject = void 0;
    var puQ = SY(),
        iuQ = function(A) {
            luQ(B, A);

            function B() {
                var Q = A !== null && A.apply(this, arguments) || this;
                return Q._value = null, Q._hasValue = !1, Q._isComplete = !1, Q
            }
            return B.prototype._checkFinalizedStatuses = function(Q) {
                var Z = this,
                    D = Z.hasError,
                    G = Z._hasValue,
                    F = Z._value,
                    I = Z.thrownError,
                    Y = Z.isStopped,
                    W = Z._isComplete;
                if (D) Q.error(I);
                else if (Y || W) G && Q.next(F), Q.complete()
            }, B.prototype.next = function(Q) {
                if (!this.isStopped) this._value = Q, this._hasValue = !0
            }, B.prototype.complete = function() {
                var Q = this,
                    Z = Q._hasValue,
                    D = Q._value,
                    G = Q._isComplete;
                if (!G) this._isComplete = !0, Z && A.prototype.next.call(this, D), A.prototype.complete.call(this)
            }, B
        }(puQ.Subject);
    $a.AsyncSubject = iuQ
});