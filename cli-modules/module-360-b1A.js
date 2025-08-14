var b1A = E((v1A) => {
    Object.defineProperty(v1A, "__esModule", {
        value: !0
    });
    v1A.headStream = of9;
    async function of9(A, B) {
        var Q;
        let Z = 0,
            D = [],
            G = A.getReader(),
            F = !1;
        while (!F) {
            let {
                done: W,
                value: J
            } = await G.read();
            if (J) D.push(J), Z += (Q = J === null || J === void 0 ? void 0 : J.byteLength) !== null && Q !== void 0 ? Q : 0;
            if (Z >= B) break;
            F = W
        }
        G.releaseLock();
        let I = new Uint8Array(Math.min(B, Z)),
            Y = 0;
        for (let W of D) {
            if (W.byteLength > I.byteLength - Y) {
                I.set(W.subarray(0, I.byteLength - Y), Y);
                break
            } else I.set(W, Y);
            Y += W.length
        }
        return I
    }
});