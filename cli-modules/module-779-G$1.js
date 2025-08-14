var G$1 = E((efA) => {
    Object.defineProperty(efA, "__esModule", {
        value: !0
    });
    efA.combineLatestInit = efA.combineLatest = void 0;
    var LlQ = I3(),
        MlQ = $B0(),
        rfA = KT(),
        ofA = PY(),
        RlQ = Mk(),
        afA = SV(),
        OlQ = qB0(),
        TlQ = U9(),
        PlQ = VT();

    function SlQ() {
        var A = [];
        for (var B = 0; B < arguments.length; B++) A[B] = arguments[B];
        var Q = afA.popScheduler(A),
            Z = afA.popResultSelector(A),
            D = MlQ.argsArgArrayOrObject(A),
            G = D.args,
            F = D.keys;
        if (G.length === 0) return rfA.from([], Q);
        var I = new LlQ.Observable(tfA(G, Q, F ? function(Y) {
            return OlQ.createObject(F, Y)
        } : ofA.identity));
        return Z ? I.pipe(RlQ.mapOneOrManyArgs(Z)) : I
    }
    efA.combineLatest = SlQ;

    function tfA(A, B, Q) {
        if (Q === void 0) Q = ofA.identity;
        return function(Z) {
            sfA(B, function() {
                var D = A.length,
                    G = new Array(D),
                    F = D,
                    I = D,
                    Y = function(J) {
                        sfA(B, function() {
                            var X = rfA.from(A[J], B),
                                V = !1;
                            X.subscribe(TlQ.createOperatorSubscriber(Z, function(K) {
                                if (G[J] = K, !V) V = !0, I--;
                                if (!I) Z.next(Q(G.slice()))
                            }, function() {
                                if (!--F) Z.complete()
                            }))
                        }, Z)
                    };
                for (var W = 0; W < D; W++) Y(W)
            }, Z)
        }
    }
    efA.combineLatestInit = tfA;

    function sfA(A, B, Q) {
        if (A) PlQ.executeSchedule(Q, A, B);
        else B()
    }
});