var U$1 = E((DmA) => {
    Object.defineProperty(DmA, "__esModule", {
        value: !0
    });
    DmA.createFind = DmA.find = void 0;
    var ysQ = FB(),
        ksQ = U9();

    function _sQ(A, B) {
        return ysQ.operate(ZmA(A, B, "value"))
    }
    DmA.find = _sQ;

    function ZmA(A, B, Q) {
        var Z = Q === "index";
        return function(D, G) {
            var F = 0;
            D.subscribe(ksQ.createOperatorSubscriber(G, function(I) {
                var Y = F++;
                if (A.call(B, I, Y, D)) G.next(Z ? Y : I), G.complete()
            }, function() {
                G.next(Z ? -1 : void 0), G.complete()
            }))
        }
    }
    DmA.createFind = ZmA
});