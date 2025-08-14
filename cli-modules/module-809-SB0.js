var SB0 = E((MgA) => {
    Object.defineProperty(MgA, "__esModule", {
        value: !0
    });
    MgA.buffer = void 0;
    var fiQ = FB(),
        hiQ = TY(),
        LgA = U9(),
        giQ = W4();

    function uiQ(A) {
        return fiQ.operate(function(B, Q) {
            var Z = [];
            return B.subscribe(LgA.createOperatorSubscriber(Q, function(D) {
                    return Z.push(D)
                }, function() {
                    Q.next(Z), Q.complete()
                })), giQ.innerFrom(A).subscribe(LgA.createOperatorSubscriber(Q, function() {
                    var D = Z;
                    Z = [], Q.next(D)
                }, hiQ.noop)),
                function() {
                    Z = null
                }
        })
    }
    MgA.buffer = uiQ
});