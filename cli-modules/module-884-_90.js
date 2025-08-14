var _90 = E((UdA) => {
    Object.defineProperty(UdA, "__esModule", {
        value: !0
    });
    UdA.shareReplay = void 0;
    var ooQ = ow1(),
        toQ = N$1();

    function eoQ(A, B, Q) {
        var Z, D, G, F, I = !1;
        if (A && typeof A === "object") Z = A.bufferSize, F = Z === void 0 ? 1 / 0 : Z, D = A.windowTime, B = D === void 0 ? 1 / 0 : D, G = A.refCount, I = G === void 0 ? !1 : G, Q = A.scheduler;
        else F = A !== null && A !== void 0 ? A : 1 / 0;
        return toQ.share({
            connector: function() {
                return new ooQ.ReplaySubject(F, B, Q)
            },
            resetOnError: !0,
            resetOnComplete: !1,
            resetOnRefCountZero: I
        })
    }
    UdA.shareReplay = eoQ
});