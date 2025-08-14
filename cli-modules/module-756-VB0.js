var VB0 = E((sbA) => {
    Object.defineProperty(sbA, "__esModule", {
        value: !0
    });
    sbA.scheduleAsyncIterable = void 0;
    var adQ = I3(),
        abA = VT();

    function sdQ(A, B) {
        if (!A) throw new Error("Iterable cannot be null");
        return new adQ.Observable(function(Q) {
            abA.executeSchedule(Q, B, function() {
                var Z = A[Symbol.asyncIterator]();
                abA.executeSchedule(Q, B, function() {
                    Z.next().then(function(D) {
                        if (D.done) Q.complete();
                        else Q.next(D.value)
                    })
                }, 0, !0)
            })
        })
    }
    sbA.scheduleAsyncIterable = sdQ
});