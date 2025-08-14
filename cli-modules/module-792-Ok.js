var Ok = E((khA) => {
    Object.defineProperty(khA, "__esModule", {
        value: !0
    });
    khA.timer = void 0;
    var kpQ = I3(),
        _pQ = PV(),
        xpQ = B61(),
        vpQ = D$1();

    function bpQ(A, B, Q) {
        if (A === void 0) A = 0;
        if (Q === void 0) Q = _pQ.async;
        var Z = -1;
        if (B != null)
            if (xpQ.isScheduler(B)) Q = B;
            else Z = B;
        return new kpQ.Observable(function(D) {
            var G = vpQ.isValidDate(A) ? +A - Q.now() : A;
            if (G < 0) G = 0;
            var F = 0;
            return Q.schedule(function() {
                if (!D.closed)
                    if (D.next(F++), 0 <= Z) this.schedule(void 0, Z);
                    else D.complete()
            }, G)
        })
    }
    khA.timer = bpQ
});