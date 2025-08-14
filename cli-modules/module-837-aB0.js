var aB0 = E((OuA) => {
    Object.defineProperty(OuA, "__esModule", {
        value: !0
    });
    OuA.delay = void 0;
    var faQ = PV(),
        haQ = C$1(),
        gaQ = Ok();

    function uaQ(A, B) {
        if (B === void 0) B = faQ.asyncScheduler;
        var Q = gaQ.timer(A, B);
        return haQ.delayWhen(function() {
            return Q
        })
    }
    OuA.delay = uaQ
});