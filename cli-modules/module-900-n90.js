var n90 = E((QcA) => {
    Object.defineProperty(QcA, "__esModule", {
        value: !0
    });
    QcA.TimeInterval = QcA.timeInterval = void 0;
    var etQ = PV(),
        AeQ = FB(),
        BeQ = U9();

    function QeQ(A) {
        if (A === void 0) A = etQ.asyncScheduler;
        return AeQ.operate(function(B, Q) {
            var Z = A.now();
            B.subscribe(BeQ.createOperatorSubscriber(Q, function(D) {
                var G = A.now(),
                    F = G - Z;
                Z = G, Q.next(new BcA(D, F))
            }))
        })
    }
    QcA.timeInterval = QeQ;
    var BcA = function() {
        function A(B, Q) {
            this.value = B, this.interval = Q
        }
        return A
    }();
    QcA.TimeInterval = BcA
});