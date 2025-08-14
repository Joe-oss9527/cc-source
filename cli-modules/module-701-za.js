var za = E((xw) => {
    var xxA = xw && xw.__extends || function() {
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
    Object.defineProperty(xw, "__esModule", {
        value: !0
    });
    xw.EMPTY_OBSERVER = xw.SafeSubscriber = xw.Subscriber = void 0;
    var agQ = l5(),
        kxA = YC(),
        d20 = Ha(),
        sgQ = h20(),
        _xA = TY(),
        g20 = PxA(),
        rgQ = f20(),
        ogQ = nw1(),
        vxA = function(A) {
            xxA(B, A);

            function B(Q) {
                var Z = A.call(this) || this;
                if (Z.isStopped = !1, Q) {
                    if (Z.destination = Q, kxA.isSubscription(Q)) Q.add(Z)
                } else Z.destination = xw.EMPTY_OBSERVER;
                return Z
            }
            return B.create = function(Q, Z, D) {
                return new bxA(Q, Z, D)
            }, B.prototype.next = function(Q) {
                if (this.isStopped) m20(g20.nextNotification(Q), this);
                else this._next(Q)
            }, B.prototype.error = function(Q) {
                if (this.isStopped) m20(g20.errorNotification(Q), this);
                else this.isStopped = !0, this._error(Q)
            }, B.prototype.complete = function() {
                if (this.isStopped) m20(g20.COMPLETE_NOTIFICATION, this);
                else this.isStopped = !0, this._complete()
            }, B.prototype.unsubscribe = function() {
                if (!this.closed) this.isStopped = !0, A.prototype.unsubscribe.call(this), this.destination = null
            }, B.prototype._next = function(Q) {
                this.destination.next(Q)
            }, B.prototype._error = function(Q) {
                try {
                    this.destination.error(Q)
                } finally {
                    this.unsubscribe()
                }
            }, B.prototype._complete = function() {
                try {
                    this.destination.complete()
                } finally {
                    this.unsubscribe()
                }
            }, B
        }(kxA.Subscription);
    xw.Subscriber = vxA;
    var tgQ = Function.prototype.bind;

    function u20(A, B) {
        return tgQ.call(A, B)
    }
    var egQ = function() {
            function A(B) {
                this.partialObserver = B
            }
            return A.prototype.next = function(B) {
                var Q = this.partialObserver;
                if (Q.next) try {
                    Q.next(B)
                } catch (Z) {
                    aw1(Z)
                }
            }, A.prototype.error = function(B) {
                var Q = this.partialObserver;
                if (Q.error) try {
                    Q.error(B)
                } catch (Z) {
                    aw1(Z)
                } else aw1(B)
            }, A.prototype.complete = function() {
                var B = this.partialObserver;
                if (B.complete) try {
                    B.complete()
                } catch (Q) {
                    aw1(Q)
                }
            }, A
        }(),
        bxA = function(A) {
            xxA(B, A);

            function B(Q, Z, D) {
                var G = A.call(this) || this,
                    F;
                if (agQ.isFunction(Q) || !Q) F = {
                    next: Q !== null && Q !== void 0 ? Q : void 0,
                    error: Z !== null && Z !== void 0 ? Z : void 0,
                    complete: D !== null && D !== void 0 ? D : void 0
                };
                else {
                    var I;
                    if (G && d20.config.useDeprecatedNextContext) I = Object.create(Q), I.unsubscribe = function() {
                        return G.unsubscribe()
                    }, F = {
                        next: Q.next && u20(Q.next, I),
                        error: Q.error && u20(Q.error, I),
                        complete: Q.complete && u20(Q.complete, I)
                    };
                    else F = Q
                }
                return G.destination = new egQ(F), G
            }
            return B
        }(vxA);
    xw.SafeSubscriber = bxA;

    function aw1(A) {
        if (d20.config.useDeprecatedSynchronousErrorHandling) ogQ.captureError(A);
        else sgQ.reportUnhandledError(A)
    }

    function AuQ(A) {
        throw A
    }

    function m20(A, B) {
        var Q = d20.config.onStoppedNotification;
        Q && rgQ.timeoutProvider.setTimeout(function() {
            return Q(A, B)
        })
    }
    xw.EMPTY_OBSERVER = {
        closed: !0,
        next: _xA.noop,
        error: AuQ,
        complete: _xA.noop
    }
});