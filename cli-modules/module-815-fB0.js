var fB0 = E((vgA) => {
    Object.defineProperty(vgA, "__esModule", {
        value: !0
    });
    vgA.scanInternals = void 0;
    var XnQ = U9();

    function VnQ(A, B, Q, Z, D) {
        return function(G, F) {
            var I = Q,
                Y = B,
                W = 0;
            G.subscribe(XnQ.createOperatorSubscriber(F, function(J) {
                var X = W++;
                Y = I ? A(Y, J, X) : (I = !0, J), Z && F.next(Y)
            }, D && function() {
                I && F.next(Y), F.complete()
            }))
        }
    }
    vgA.scanInternals = VnQ
});