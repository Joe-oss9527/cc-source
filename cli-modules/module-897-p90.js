var p90 = E((adA) => {
    Object.defineProperty(adA, "__esModule", {
        value: !0
    });
    adA.tap = void 0;
    var mtQ = l5(),
        dtQ = FB(),
        ctQ = U9(),
        ltQ = PY();

    function ptQ(A, B, Q) {
        var Z = mtQ.isFunction(A) || B || Q ? {
            next: A,
            error: B,
            complete: Q
        } : A;
        return Z ? dtQ.operate(function(D, G) {
            var F;
            (F = Z.subscribe) === null || F === void 0 || F.call(Z);
            var I = !0;
            D.subscribe(ctQ.createOperatorSubscriber(G, function(Y) {
                var W;
                (W = Z.next) === null || W === void 0 || W.call(Z, Y), G.next(Y)
            }, function() {
                var Y;
                I = !1, (Y = Z.complete) === null || Y === void 0 || Y.call(Z), G.complete()
            }, function(Y) {
                var W;
                I = !1, (W = Z.error) === null || W === void 0 || W.call(Z, Y), G.error(Y)
            }, function() {
                var Y, W;
                if (I)(Y = Z.unsubscribe) === null || Y === void 0 || Y.call(Z);
                (W = Z.finalize) === null || W === void 0 || W.call(Z)
            }))
        }) : ltQ.identity
    }
    adA.tap = ptQ
});