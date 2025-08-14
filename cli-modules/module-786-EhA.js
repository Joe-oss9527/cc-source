var EhA = E((HhA) => {
    Object.defineProperty(HhA, "__esModule", {
        value: !0
    });
    HhA.connectable = void 0;
    var olQ = SY(),
        tlQ = I3(),
        elQ = G61(),
        ApQ = {
            connector: function() {
                return new olQ.Subject
            },
            resetOnDisconnect: !0
        };

    function BpQ(A, B) {
        if (B === void 0) B = ApQ;
        var Q = null,
            Z = B.connector,
            D = B.resetOnDisconnect,
            G = D === void 0 ? !0 : D,
            F = Z(),
            I = new tlQ.Observable(function(Y) {
                return F.subscribe(Y)
            });
        return I.connect = function() {
            if (!Q || Q.closed) {
                if (Q = elQ.defer(function() {
                        return A
                    }).subscribe(F), G) Q.add(function() {
                    return F = Z()
                })
            }
            return Q
        }, I
    }
    HhA.connectable = BpQ
});