var ca = E((zuA) => {
    Object.defineProperty(zuA, "__esModule", {
        value: !0
    });
    zuA.take = void 0;
    var NaQ = bw(),
        LaQ = FB(),
        MaQ = U9();

    function RaQ(A) {
        return A <= 0 ? function() {
            return NaQ.EMPTY
        } : LaQ.operate(function(B, Q) {
            var Z = 0;
            B.subscribe(MaQ.createOperatorSubscriber(Q, function(D) {
                if (++Z <= A) {
                    if (Q.next(D), A <= Z) Q.complete()
                }
            }))
        })
    }
    zuA.take = RaQ
});