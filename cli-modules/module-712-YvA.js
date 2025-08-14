var YvA = E((FvA) => {
    Object.defineProperty(FvA, "__esModule", {
        value: !0
    });
    FvA.animationFrames = void 0;
    var SuQ = I3(),
        juQ = BvA(),
        DvA = i20();

    function yuQ(A) {
        return A ? GvA(A) : kuQ
    }
    FvA.animationFrames = yuQ;

    function GvA(A) {
        return new SuQ.Observable(function(B) {
            var Q = A || juQ.performanceTimestampProvider,
                Z = Q.now(),
                D = 0,
                G = function() {
                    if (!B.closed) D = DvA.animationFrameProvider.requestAnimationFrame(function(F) {
                        D = 0;
                        var I = Q.now();
                        B.next({
                            timestamp: A ? I : F,
                            elapsed: I - Z
                        }), G()
                    })
                };
            return G(),
                function() {
                    if (D) DvA.animationFrameProvider.cancelAnimationFrame(D)
                }
        })
    }
    var kuQ = GvA()
});