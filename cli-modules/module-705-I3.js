var I3 = E((pxA) => {
    Object.defineProperty(pxA, "__esModule", {
        value: !0
    });
    pxA.Observable = void 0;
    var l20 = za(),
        GuQ = YC(),
        FuQ = t41(),
        IuQ = e41(),
        YuQ = Ha(),
        c20 = l5(),
        WuQ = nw1(),
        JuQ = function() {
            function A(B) {
                if (B) this._subscribe = B
            }
            return A.prototype.lift = function(B) {
                var Q = new A;
                return Q.source = this, Q.operator = B, Q
            }, A.prototype.subscribe = function(B, Q, Z) {
                var D = this,
                    G = VuQ(B) ? B : new l20.SafeSubscriber(B, Q, Z);
                return WuQ.errorContext(function() {
                    var F = D,
                        I = F.operator,
                        Y = F.source;
                    G.add(I ? I.call(G, Y) : Y ? D._subscribe(G) : D._trySubscribe(G))
                }), G
            }, A.prototype._trySubscribe = function(B) {
                try {
                    return this._subscribe(B)
                } catch (Q) {
                    B.error(Q)
                }
            }, A.prototype.forEach = function(B, Q) {
                var Z = this;
                return Q = lxA(Q), new Q(function(D, G) {
                    var F = new l20.SafeSubscriber({
                        next: function(I) {
                            try {
                                B(I)
                            } catch (Y) {
                                G(Y), F.unsubscribe()
                            }
                        },
                        error: G,
                        complete: D
                    });
                    Z.subscribe(F)
                })
            }, A.prototype._subscribe = function(B) {
                var Q;
                return (Q = this.source) === null || Q === void 0 ? void 0 : Q.subscribe(B)
            }, A.prototype[FuQ.observable] = function() {
                return this
            }, A.prototype.pipe = function() {
                var B = [];
                for (var Q = 0; Q < arguments.length; Q++) B[Q] = arguments[Q];
                return IuQ.pipeFromArray(B)(this)
            }, A.prototype.toPromise = function(B) {
                var Q = this;
                return B = lxA(B), new B(function(Z, D) {
                    var G;
                    Q.subscribe(function(F) {
                        return G = F
                    }, function(F) {
                        return D(F)
                    }, function() {
                        return Z(G)
                    })
                })
            }, A.create = function(B) {
                return new A(B)
            }, A
        }();
    pxA.Observable = JuQ;

    function lxA(A) {
        var B;
        return (B = A !== null && A !== void 0 ? A : YuQ.config.Promise) !== null && B !== void 0 ? B : Promise
    }

    function XuQ(A) {
        return A && c20.isFunction(A.next) && c20.isFunction(A.error) && c20.isFunction(A.complete)
    }

    function VuQ(A) {
        return A && A instanceof l20.Subscriber || XuQ(A) && GuQ.isSubscription(A)
    }
});