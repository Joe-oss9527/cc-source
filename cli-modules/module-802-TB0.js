var TB0 = E((YgA) => {
    Object.defineProperty(YgA, "__esModule", {
        value: !0
    });
    YgA.raceInit = YgA.race = void 0;
    var WiQ = I3(),
        FgA = W4(),
        JiQ = Ug(),
        XiQ = U9();

    function ViQ() {
        var A = [];
        for (var B = 0; B < arguments.length; B++) A[B] = arguments[B];
        return A = JiQ.argsOrArgArray(A), A.length === 1 ? FgA.innerFrom(A[0]) : new WiQ.Observable(IgA(A))
    }
    YgA.race = ViQ;

    function IgA(A) {
        return function(B) {
            var Q = [],
                Z = function(G) {
                    Q.push(FgA.innerFrom(A[G]).subscribe(XiQ.createOperatorSubscriber(B, function(F) {
                        if (Q) {
                            for (var I = 0; I < Q.length; I++) I !== G && Q[I].unsubscribe();
                            Q = null
                        }
                        B.next(F)
                    })))
                };
            for (var D = 0; Q && !B.closed && D < A.length; D++) Z(D)
        }
    }
    YgA.raceInit = IgA
});