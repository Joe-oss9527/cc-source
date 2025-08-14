var A61 = E((Ea) => {
    var NuQ = Ea && Ea.__extends || function() {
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
    Object.defineProperty(Ea, "__esModule", {
        value: !0
    });
    Ea.ConnectableObservable = void 0;
    var LuQ = I3(),
        exA = YC(),
        MuQ = sw1(),
        RuQ = U9(),
        OuQ = FB(),
        TuQ = function(A) {
            NuQ(B, A);

            function B(Q, Z) {
                var D = A.call(this) || this;
                if (D.source = Q, D.subjectFactory = Z, D._subject = null, D._refCount = 0, D._connection = null, OuQ.hasLift(Q)) D.lift = Q.lift;
                return D
            }
            return B.prototype._subscribe = function(Q) {
                return this.getSubject().subscribe(Q)
            }, B.prototype.getSubject = function() {
                var Q = this._subject;
                if (!Q || Q.isStopped) this._subject = this.subjectFactory();
                return this._subject
            }, B.prototype._teardown = function() {
                this._refCount = 0;
                var Q = this._connection;
                this._subject = this._connection = null, Q === null || Q === void 0 || Q.unsubscribe()
            }, B.prototype.connect = function() {
                var Q = this,
                    Z = this._connection;
                if (!Z) {
                    Z = this._connection = new exA.Subscription;
                    var D = this.getSubject();
                    if (Z.add(this.source.subscribe(RuQ.createOperatorSubscriber(D, void 0, function() {
                            Q._teardown(), D.complete()
                        }, function(G) {
                            Q._teardown(), D.error(G)
                        }, function() {
                            return Q._teardown()
                        }))), Z.closed) this._connection = null, Z = exA.Subscription.EMPTY
                }
                return Z
            }, B.prototype.refCount = function() {
                return MuQ.refCount()(this)
            }, B
        }(LuQ.Observable);
    Ea.ConnectableObservable = TuQ
});