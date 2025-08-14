var F61 = E((GuA) => {
    Object.defineProperty(GuA, "__esModule", {
        value: !0
    });
    GuA.connect = void 0;
    var ZaQ = SY(),
        DaQ = W4(),
        GaQ = FB(),
        FaQ = DuA(),
        IaQ = {
            connector: function() {
                return new ZaQ.Subject
            }
        };

    function YaQ(A, B) {
        if (B === void 0) B = IaQ;
        var Q = B.connector;
        return GaQ.operate(function(Z, D) {
            var G = Q();
            DaQ.innerFrom(A(FaQ.fromSubscribable(G))).subscribe(D), D.add(Z.subscribe(G))
        })
    }
    GuA.connect = YaQ
});