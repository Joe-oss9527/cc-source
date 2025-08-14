var MAA = E((LAA) => {
    Object.defineProperty(LAA, "__esModule", {
        value: !0
    });
    LAA.splitStream = $u9;
    var qAA = W1("stream"),
        wu9 = $AA(),
        NAA = Cy();
    async function $u9(A) {
        if (NAA.isReadableStream(A) || NAA.isBlob(A)) return wu9.splitStream(A);
        let B = new qAA.PassThrough,
            Q = new qAA.PassThrough;
        return A.pipe(B), A.pipe(Q), [B, Q]
    }
});