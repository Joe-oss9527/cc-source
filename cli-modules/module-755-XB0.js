var XB0 = E((ibA) => {
    Object.defineProperty(ibA, "__esModule", {
        value: !0
    });
    ibA.scheduleIterable = void 0;
    var ldQ = I3(),
        pdQ = FB0(),
        idQ = l5(),
        pbA = VT();

    function ndQ(A, B) {
        return new ldQ.Observable(function(Q) {
            var Z;
            return pbA.executeSchedule(Q, B, function() {
                    Z = A[pdQ.iterator](), pbA.executeSchedule(Q, B, function() {
                        var D, G, F;
                        try {
                            D = Z.next(), G = D.value, F = D.done
                        } catch (I) {
                            Q.error(I);
                            return
                        }
                        if (F) Q.complete();
                        else Q.next(G)
                    }, 0, !0)
                }),
                function() {
                    return idQ.isFunction(Z === null || Z === void 0 ? void 0 : Z.return) && Z.return()
                }
        })
    }
    ibA.scheduleIterable = ndQ
});