var wB0 = E((Rk) => {
    var GlQ = Rk && Rk.__read || function(A, B) {
            var Q = typeof Symbol === "function" && A[Symbol.iterator];
            if (!Q) return A;
            var Z = Q.call(A),
                D, G = [],
                F;
            try {
                while ((B === void 0 || B-- > 0) && !(D = Z.next()).done) G.push(D.value)
            } catch (I) {
                F = {
                    error: I
                }
            } finally {
                try {
                    if (D && !D.done && (Q = Z.return)) Q.call(Z)
                } finally {
                    if (F) throw F.error
                }
            }
            return G
        },
        ffA = Rk && Rk.__spreadArray || function(A, B) {
            for (var Q = 0, Z = B.length, D = A.length; Q < Z; Q++, D++) A[D] = B[Q];
            return A
        };
    Object.defineProperty(Rk, "__esModule", {
        value: !0
    });
    Rk.bindCallbackInternals = void 0;
    var FlQ = B61(),
        IlQ = I3(),
        YlQ = va(),
        WlQ = Mk(),
        JlQ = xa(),
        XlQ = tw1();

    function UB0(A, B, Q, Z) {
        if (Q)
            if (FlQ.isScheduler(Q)) Z = Q;
            else return function() {
                var D = [];
                for (var G = 0; G < arguments.length; G++) D[G] = arguments[G];
                return UB0(A, B, Z).apply(this, D).pipe(WlQ.mapOneOrManyArgs(Q))
            };
        if (Z) return function() {
            var D = [];
            for (var G = 0; G < arguments.length; G++) D[G] = arguments[G];
            return UB0(A, B).apply(this, D).pipe(YlQ.subscribeOn(Z), JlQ.observeOn(Z))
        };
        return function() {
            var D = this,
                G = [];
            for (var F = 0; F < arguments.length; F++) G[F] = arguments[F];
            var I = new XlQ.AsyncSubject,
                Y = !0;
            return new IlQ.Observable(function(W) {
                var J = I.subscribe(W);
                if (Y) {
                    Y = !1;
                    var X = !1,
                        V = !1;
                    if (B.apply(D, ffA(ffA([], GlQ(G)), [function() {
                            var K = [];
                            for (var C = 0; C < arguments.length; C++) K[C] = arguments[C];
                            if (A) {
                                var H = K.shift();
                                if (H != null) {
                                    I.error(H);
                                    return
                                }
                            }
                            if (I.next(1 < K.length ? K : K[0]), V = !0, X) I.complete()
                        }])), V) I.complete();
                    X = !0
                }
                return J
            })
        }
    }
    Rk.bindCallbackInternals = UB0
});