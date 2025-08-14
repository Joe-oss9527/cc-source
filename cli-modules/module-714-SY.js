var SY = E((FL) => {
    var VvA = FL && FL.__extends || function() {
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
        }(),
        xuQ = FL && FL.__values || function(A) {
            var B = typeof Symbol === "function" && Symbol.iterator,
                Q = B && A[B],
                Z = 0;
            if (Q) return Q.call(A);
            if (A && typeof A.length === "number") return {
                next: function() {
                    if (A && Z >= A.length) A = void 0;
                    return {
                        value: A && A[Z++],
                        done: !A
                    }
                }
            };
            throw new TypeError(B ? "Object is not iterable." : "Symbol.iterator is not defined.")
        };
    Object.defineProperty(FL, "__esModule", {
        value: !0
    });
    FL.AnonymousSubject = FL.Subject = void 0;
    var XvA = I3(),
        s20 = YC(),
        vuQ = n20(),
        buQ = XT(),
        a20 = nw1(),
        KvA = function(A) {
            VvA(B, A);

            function B() {
                var Q = A.call(this) || this;
                return Q.closed = !1, Q.currentObservers = null, Q.observers = [], Q.isStopped = !1, Q.hasError = !1, Q.thrownError = null, Q
            }
            return B.prototype.lift = function(Q) {
                var Z = new r20(this, this);
                return Z.operator = Q, Z
            }, B.prototype._throwIfClosed = function() {
                if (this.closed) throw new vuQ.ObjectUnsubscribedError
            }, B.prototype.next = function(Q) {
                var Z = this;
                a20.errorContext(function() {
                    var D, G;
                    if (Z._throwIfClosed(), !Z.isStopped) {
                        if (!Z.currentObservers) Z.currentObservers = Array.from(Z.observers);
                        try {
                            for (var F = xuQ(Z.currentObservers), I = F.next(); !I.done; I = F.next()) {
                                var Y = I.value;
                                Y.next(Q)
                            }
                        } catch (W) {
                            D = {
                                error: W
                            }
                        } finally {
                            try {
                                if (I && !I.done && (G = F.return)) G.call(F)
                            } finally {
                                if (D) throw D.error
                            }
                        }
                    }
                })
            }, B.prototype.error = function(Q) {
                var Z = this;
                a20.errorContext(function() {
                    if (Z._throwIfClosed(), !Z.isStopped) {
                        Z.hasError = Z.isStopped = !0, Z.thrownError = Q;
                        var D = Z.observers;
                        while (D.length) D.shift().error(Q)
                    }
                })
            }, B.prototype.complete = function() {
                var Q = this;
                a20.errorContext(function() {
                    if (Q._throwIfClosed(), !Q.isStopped) {
                        Q.isStopped = !0;
                        var Z = Q.observers;
                        while (Z.length) Z.shift().complete()
                    }
                })
            }, B.prototype.unsubscribe = function() {
                this.isStopped = this.closed = !0, this.observers = this.currentObservers = null
            }, Object.defineProperty(B.prototype, "observed", {
                get: function() {
                    var Q;
                    return ((Q = this.observers) === null || Q === void 0 ? void 0 : Q.length) > 0
                },
                enumerable: !1,
                configurable: !0
            }), B.prototype._trySubscribe = function(Q) {
                return this._throwIfClosed(), A.prototype._trySubscribe.call(this, Q)
            }, B.prototype._subscribe = function(Q) {
                return this._throwIfClosed(), this._checkFinalizedStatuses(Q), this._innerSubscribe(Q)
            }, B.prototype._innerSubscribe = function(Q) {
                var Z = this,
                    D = this,
                    G = D.hasError,
                    F = D.isStopped,
                    I = D.observers;
                if (G || F) return s20.EMPTY_SUBSCRIPTION;
                return this.currentObservers = null, I.push(Q), new s20.Subscription(function() {
                    Z.currentObservers = null, buQ.arrRemove(I, Q)
                })
            }, B.prototype._checkFinalizedStatuses = function(Q) {
                var Z = this,
                    D = Z.hasError,
                    G = Z.thrownError,
                    F = Z.isStopped;
                if (D) Q.error(G);
                else if (F) Q.complete()
            }, B.prototype.asObservable = function() {
                var Q = new XvA.Observable;
                return Q.source = this, Q
            }, B.create = function(Q, Z) {
                return new r20(Q, Z)
            }, B
        }(XvA.Observable);
    FL.Subject = KvA;
    var r20 = function(A) {
        VvA(B, A);

        function B(Q, Z) {
            var D = A.call(this) || this;
            return D.destination = Q, D.source = Z, D
        }
        return B.prototype.next = function(Q) {
            var Z, D;
            (D = (Z = this.destination) === null || Z === void 0 ? void 0 : Z.next) === null || D === void 0 || D.call(Z, Q)
        }, B.prototype.error = function(Q) {
            var Z, D;
            (D = (Z = this.destination) === null || Z === void 0 ? void 0 : Z.error) === null || D === void 0 || D.call(Z, Q)
        }, B.prototype.complete = function() {
            var Q, Z;
            (Z = (Q = this.destination) === null || Q === void 0 ? void 0 : Q.complete) === null || Z === void 0 || Z.call(Q)
        }, B.prototype._subscribe = function(Q) {
            var Z, D;
            return (D = (Z = this.source) === null || Z === void 0 ? void 0 : Z.subscribe(Q)) !== null && D !== void 0 ? D : s20.EMPTY_SUBSCRIPTION
        }, B
    }(KvA);
    FL.AnonymousSubject = r20
});