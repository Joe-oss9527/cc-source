var G61 = E((KhA) => {
    Object.defineProperty(KhA, "__esModule", {
        value: !0
    });
    KhA.defer = void 0;
    var alQ = I3(),
        slQ = W4();

    function rlQ(A) {
        return new alQ.Observable(function(B) {
            slQ.innerFrom(A()).subscribe(B)
        })
    }
    KhA.defer = rlQ
});