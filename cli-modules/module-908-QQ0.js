var QQ0 = E((fk) => {
    var qcA = fk && fk.__read || function(A, B) {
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
        NcA = fk && fk.__spreadArray || function(A, B) {
            for (var Q = 0, Z = B.length, D = A.length; Q < Z; Q++, D++) A[D] = B[Q];
            return A
        };
    Object.defineProperty(fk, "__esModule", {
        value: !0
    });
    fk.withLatestFrom = void 0;
    var feQ = FB(),
        LcA = U9(),
        heQ = W4(),
        geQ = PY(),
        ueQ = TY(),
        meQ = SV();

    function deQ() {
        var A = [];
        for (var B = 0; B < arguments.length; B++) A[B] = arguments[B];
        var Q = meQ.popResultSelector(A);
        return feQ.operate(function(Z, D) {
            var G = A.length,
                F = new Array(G),
                I = A.map(function() {
                    return !1
                }),
                Y = !1,
                W = function(X) {
                    heQ.innerFrom(A[X]).subscribe(LcA.createOperatorSubscriber(D, function(V) {
                        if (F[X] = V, !Y && !I[X]) I[X] = !0, (Y = I.every(geQ.identity)) && (I = null)
                    }, ueQ.noop))
                };
            for (var J = 0; J < G; J++) W(J);
            Z.subscribe(LcA.createOperatorSubscriber(D, function(X) {
                if (Y) {
                    var V = NcA([X], qcA(F));
                    D.next(Q ? Q.apply(void 0, NcA([], qcA(V))) : V)
                }
            }))
        })
    }
    fk.withLatestFrom = deQ
});