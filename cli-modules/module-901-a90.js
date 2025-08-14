var a90 = E((DcA) => {
    Object.defineProperty(DcA, "__esModule", {
        value: !0
    });
    DcA.timeoutWith = void 0;
    var DeQ = PV(),
        GeQ = D$1(),
        FeQ = Q61();

    function IeQ(A, B, Q) {
        var Z, D, G;
        if (Q = Q !== null && Q !== void 0 ? Q : DeQ.async, GeQ.isValidDate(A)) Z = A;
        else if (typeof A === "number") D = A;
        if (B) G = function() {
            return B
        };
        else throw new TypeError("No observable provided to switch to");
        if (Z == null && D == null) throw new TypeError("No timeout provided.");
        return FeQ.timeout({
            first: Z,
            each: D,
            scheduler: Q,
            with: G
        })
    }
    DcA.timeoutWith = IeQ
});