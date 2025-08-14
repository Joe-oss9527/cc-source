var LB0 = E((xhA) => {
    Object.defineProperty(xhA, "__esModule", {
        value: !0
    });
    xhA.interval = void 0;
    var fpQ = PV(),
        hpQ = Ok();

    function gpQ(A, B) {
        if (A === void 0) A = 0;
        if (B === void 0) B = fpQ.asyncScheduler;
        if (A < 0) A = 0;
        return hpQ.timer(A, A, B)
    }
    xhA.interval = gpQ
});