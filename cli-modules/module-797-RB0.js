var RB0 = E((ihA) => {
    Object.defineProperty(ihA, "__esModule", {
        value: !0
    });
    ihA.onErrorResumeNext = void 0;
    var rpQ = I3(),
        opQ = Ug(),
        tpQ = U9(),
        phA = TY(),
        epQ = W4();

    function AiQ() {
        var A = [];
        for (var B = 0; B < arguments.length; B++) A[B] = arguments[B];
        var Q = opQ.argsOrArgArray(A);
        return new rpQ.Observable(function(Z) {
            var D = 0,
                G = function() {
                    if (D < Q.length) {
                        var F = void 0;
                        try {
                            F = epQ.innerFrom(Q[D++])
                        } catch (Y) {
                            G();
                            return
                        }
                        var I = new tpQ.OperatorSubscriber(Z, void 0, phA.noop, phA.noop);
                        F.subscribe(I), I.add(G)
                    } else Z.complete()
                };
            G()
        })
    }
    ihA.onErrorResumeNext = AiQ
});