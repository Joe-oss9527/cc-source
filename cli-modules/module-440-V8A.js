var V8A = E((J8A) => {
    Object.defineProperty(J8A, "__esModule", {
        value: !0
    });
    J8A.default = void 0;
    var Bt9 = Zt9(Qs1()),
        Qt9 = O91();

    function Zt9(A) {
        return A && A.__esModule ? A : {
            default: A
        }
    }
    var W8A, Zs1, Ds1 = 0,
        Gs1 = 0;

    function Dt9(A, B, Q) {
        let Z = B && Q || 0,
            D = B || new Array(16);
        A = A || {};
        let G = A.node || W8A,
            F = A.clockseq !== void 0 ? A.clockseq : Zs1;
        if (G == null || F == null) {
            let V = A.random || (A.rng || Bt9.default)();
            if (G == null) G = W8A = [V[0] | 1, V[1], V[2], V[3], V[4], V[5]];
            if (F == null) F = Zs1 = (V[6] << 8 | V[7]) & 16383
        }
        let I = A.msecs !== void 0 ? A.msecs : Date.now(),
            Y = A.nsecs !== void 0 ? A.nsecs : Gs1 + 1,
            W = I - Ds1 + (Y - Gs1) / 1e4;
        if (W < 0 && A.clockseq === void 0) F = F + 1 & 16383;
        if ((W < 0 || I > Ds1) && A.nsecs === void 0) Y = 0;
        if (Y >= 1e4) throw new Error("uuid.v1(): Can't create more than 10M uuids/sec");
        Ds1 = I, Gs1 = Y, Zs1 = F, I += 12219292800000;
        let J = ((I & 268435455) * 1e4 + Y) % 4294967296;
        D[Z++] = J >>> 24 & 255, D[Z++] = J >>> 16 & 255, D[Z++] = J >>> 8 & 255, D[Z++] = J & 255;
        let X = I / 4294967296 * 1e4 & 268435455;
        D[Z++] = X >>> 8 & 255, D[Z++] = X & 255, D[Z++] = X >>> 24 & 15 | 16, D[Z++] = X >>> 16 & 255, D[Z++] = F >>> 8 | 128, D[Z++] = F & 255;
        for (let V = 0; V < 6; ++V) D[Z + V] = G[V];
        return B || Qt9.unsafeStringify(D)
    }
    var Gt9 = Dt9;
    J8A.default = Gt9
});