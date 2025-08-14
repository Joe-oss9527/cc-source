var U9 = E(($k) => {
    var zuQ = $k && $k.__extends || function() {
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
    Object.defineProperty($k, "__esModule", {
        value: !0
    });
    $k.OperatorSubscriber = $k.createOperatorSubscriber = void 0;
    var EuQ = za();

    function UuQ(A, B, Q, Z, D) {
        return new rxA(A, B, Q, Z, D)
    }
    $k.createOperatorSubscriber = UuQ;
    var rxA = function(A) {
        zuQ(B, A);

        function B(Q, Z, D, G, F, I) {
            var Y = A.call(this, Q) || this;
            return Y.onFinalize = F, Y.shouldUnsubscribe = I, Y._next = Z ? function(W) {
                try {
                    Z(W)
                } catch (J) {
                    Q.error(J)
                }
            } : A.prototype._next, Y._error = G ? function(W) {
                try {
                    G(W)
                } catch (J) {
                    Q.error(J)
                } finally {
                    this.unsubscribe()
                }
            } : A.prototype._error, Y._complete = D ? function() {
                try {
                    D()
                } catch (W) {
                    Q.error(W)
                } finally {
                    this.unsubscribe()
                }
            } : A.prototype._complete, Y
        }
        return B.prototype.unsubscribe = function() {
            var Q;
            if (!this.shouldUnsubscribe || this.shouldUnsubscribe()) {
                var Z = this.closed;
                A.prototype.unsubscribe.call(this), !Z && ((Q = this.onFinalize) === null || Q === void 0 || Q.call(this))
            }
        }, B
    }(EuQ.Subscriber);
    $k.OperatorSubscriber = rxA
});