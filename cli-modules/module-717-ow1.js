var ow1 = E((wa) => {
    var uuQ = wa && wa.__extends || function() {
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
    Object.defineProperty(wa, "__esModule", {
        value: !0
    });
    wa.ReplaySubject = void 0;
    var muQ = SY(),
        duQ = rw1(),
        cuQ = function(A) {
            uuQ(B, A);

            function B(Q, Z, D) {
                if (Q === void 0) Q = 1 / 0;
                if (Z === void 0) Z = 1 / 0;
                if (D === void 0) D = duQ.dateTimestampProvider;
                var G = A.call(this) || this;
                return G._bufferSize = Q, G._windowTime = Z, G._timestampProvider = D, G._buffer = [], G._infiniteTimeWindow = !0, G._infiniteTimeWindow = Z === 1 / 0, G._bufferSize = Math.max(1, Q), G._windowTime = Math.max(1, Z), G
            }
            return B.prototype.next = function(Q) {
                var Z = this,
                    D = Z.isStopped,
                    G = Z._buffer,
                    F = Z._infiniteTimeWindow,
                    I = Z._timestampProvider,
                    Y = Z._windowTime;
                if (!D) G.push(Q), !F && G.push(I.now() + Y);
                this._trimBuffer(), A.prototype.next.call(this, Q)
            }, B.prototype._subscribe = function(Q) {
                this._throwIfClosed(), this._trimBuffer();
                var Z = this._innerSubscribe(Q),
                    D = this,
                    G = D._infiniteTimeWindow,
                    F = D._buffer,
                    I = F.slice();
                for (var Y = 0; Y < I.length && !Q.closed; Y += G ? 1 : 2) Q.next(I[Y]);
                return this._checkFinalizedStatuses(Q), Z
            }, B.prototype._trimBuffer = function() {
                var Q = this,
                    Z = Q._bufferSize,
                    D = Q._timestampProvider,
                    G = Q._buffer,
                    F = Q._infiniteTimeWindow,
                    I = (F ? 1 : 2) * Z;
                if (Z < 1 / 0 && I < G.length && G.splice(0, G.length - I), !F) {
                    var Y = D.now(),
                        W = 0;
                    for (var J = 1; J < G.length && G[J] <= Y; J += 2) W = J;
                    W && G.splice(0, W + 1)
                }
            }, B
        }(muQ.Subject);
    wa.ReplaySubject = cuQ
});