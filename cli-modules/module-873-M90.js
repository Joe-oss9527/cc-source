var M90 = E((imA) => {
    Object.defineProperty(imA, "__esModule", {
        value: !0
    });
    imA.publishReplay = void 0;
    var DoQ = ow1(),
        GoQ = I61(),
        pmA = l5();

    function FoQ(A, B, Q, Z) {
        if (Q && !pmA.isFunction(Q)) Z = Q;
        var D = pmA.isFunction(Q) ? Q : void 0;
        return function(G) {
            return GoQ.multicast(new DoQ.ReplaySubject(A, B, Z), D)(G)
        }
    }
    imA.publishReplay = FoQ
});