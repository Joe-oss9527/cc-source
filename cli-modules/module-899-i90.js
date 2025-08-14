var i90 = E((edA) => {
    Object.defineProperty(edA, "__esModule", {
        value: !0
    });
    edA.throttleTime = void 0;
    var stQ = PV(),
        rtQ = L$1(),
        otQ = Ok();

    function ttQ(A, B, Q) {
        if (B === void 0) B = stQ.asyncScheduler;
        var Z = otQ.timer(A, B);
        return rtQ.throttle(function() {
            return Z
        }, Q)
    }
    edA.throttleTime = ttQ
});