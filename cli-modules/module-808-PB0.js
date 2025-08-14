var PB0 = E((qgA) => {
    Object.defineProperty(qgA, "__esModule", {
        value: !0
    });
    qgA.auditTime = void 0;
    var _iQ = PV(),
        xiQ = Y$1(),
        viQ = Ok();

    function biQ(A, B) {
        if (B === void 0) B = _iQ.asyncScheduler;
        return xiQ.audit(function() {
            return viQ.timer(A, B)
        })
    }
    qgA.auditTime = biQ
});