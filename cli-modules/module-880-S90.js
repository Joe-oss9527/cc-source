var S90 = E((WdA) => {
    Object.defineProperty(WdA, "__esModule", {
        value: !0
    });
    WdA.sampleTime = void 0;
    var voQ = PV(),
        boQ = q$1(),
        foQ = LB0();

    function hoQ(A, B) {
        if (B === void 0) B = voQ.asyncScheduler;
        return boQ.sample(foQ.interval(A, B))
    }
    WdA.sampleTime = hoQ
});