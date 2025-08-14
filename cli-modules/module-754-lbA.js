var lbA = E((dbA) => {
    Object.defineProperty(dbA, "__esModule", {
        value: !0
    });
    dbA.scheduleArray = void 0;
    var ddQ = I3();

    function cdQ(A, B) {
        return new ddQ.Observable(function(Q) {
            var Z = 0;
            return B.schedule(function() {
                if (Z === A.length) Q.complete();
                else if (Q.next(A[Z++]), !Q.closed) this.schedule()
            })
        })
    }
    dbA.scheduleArray = cdQ
});