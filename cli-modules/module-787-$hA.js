var $hA = E((UhA) => {
    Object.defineProperty(UhA, "__esModule", {
        value: !0
    });
    UhA.forkJoin = void 0;
    var QpQ = I3(),
        ZpQ = $B0(),
        DpQ = W4(),
        GpQ = SV(),
        FpQ = U9(),
        IpQ = Mk(),
        YpQ = qB0();

    function WpQ() {
        var A = [];
        for (var B = 0; B < arguments.length; B++) A[B] = arguments[B];
        var Q = GpQ.popResultSelector(A),
            Z = ZpQ.argsArgArrayOrObject(A),
            D = Z.args,
            G = Z.keys,
            F = new QpQ.Observable(function(I) {
                var Y = D.length;
                if (!Y) {
                    I.complete();
                    return
                }
                var W = new Array(Y),
                    J = Y,
                    X = Y,
                    V = function(C) {
                        var H = !1;
                        DpQ.innerFrom(D[C]).subscribe(FpQ.createOperatorSubscriber(I, function(z) {
                            if (!H) H = !0, X--;
                            W[C] = z
                        }, function() {
                            return J--
                        }, void 0, function() {
                            if (!J || !H) {
                                if (!X) I.next(G ? YpQ.createObject(G, W) : W);
                                I.complete()
                            }
                        }))
                    };
                for (var K = 0; K < Y; K++) V(K)
            });
        return Q ? F.pipe(IpQ.mapOneOrManyArgs(Q)) : F
    }
    UhA.forkJoin = WpQ
});