var Bw1 = E((I65, PyA) => {
    var {
        maxUnsigned16Bit: exQ
    } = Dg(), A20, R41 = null, rn = 16386;
    try {
        A20 = W1("node:crypto")
    } catch {
        A20 = {
            randomFillSync: function A(B, Q, Z) {
                for (let D = 0; D < B.length; ++D) B[D] = Math.random() * 255 | 0;
                return B
            }
        }
    }

    function AvQ() {
        if (rn === 16386) rn = 0, A20.randomFillSync(R41 ??= Buffer.allocUnsafe(16386), 0, 16386);
        return [R41[rn++], R41[rn++], R41[rn++], R41[rn++]]
    }
    class TyA {
        constructor(A) {
            this.frameData = A
        }
        createFrame(A) {
            let B = this.frameData,
                Q = AvQ(),
                Z = B?.byteLength ?? 0,
                D = Z,
                G = 6;
            if (Z > exQ) G += 8, D = 127;
            else if (Z > 125) G += 2, D = 126;
            let F = Buffer.allocUnsafe(Z + G);
            F[0] = F[1] = 0, F[0] |= 128, F[0] = (F[0] & 240) + A; /*! ws. MIT License. Einar Otto Stangvik <einaros@gmail.com> */
            if (F[G - 4] = Q[0], F[G - 3] = Q[1], F[G - 2] = Q[2], F[G - 1] = Q[3], F[1] = D, D === 126) F.writeUInt16BE(Z, 2);
            else if (D === 127) F[2] = F[3] = 0, F.writeUIntBE(Z, 4, 6);
            F[1] |= 128;
            for (let I = 0; I < Z; ++I) F[G + I] = B[I] ^ Q[I & 3];
            return F
        }
    }
    PyA.exports = {
        WebsocketFrameSend: TyA
    }
});