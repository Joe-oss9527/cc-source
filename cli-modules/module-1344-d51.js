var d51 = E((PR5, FO1) => {
    var {
        EMPTY_BUFFER: Mn4
    } = VP(), QF0 = Buffer[Symbol.species];

    function Rn4(A, B) {
        if (A.length === 0) return Mn4;
        if (A.length === 1) return A[0];
        let Q = Buffer.allocUnsafe(B),
            Z = 0;
        for (let D = 0; D < A.length; D++) {
            let G = A[D];
            Q.set(G, Z), Z += G.length
        }
        if (Z < B) return new QF0(Q.buffer, Q.byteOffset, Z);
        return Q
    }

    function uN2(A, B, Q, Z, D) {
        for (let G = 0; G < D; G++) Q[Z + G] = A[G] ^ B[G & 3]
    }

    function mN2(A, B) {
        for (let Q = 0; Q < A.length; Q++) A[Q] ^= B[Q & 3]
    }

    function On4(A) {
        if (A.length === A.buffer.byteLength) return A.buffer;
        return A.buffer.slice(A.byteOffset, A.byteOffset + A.length)
    }

    function ZF0(A) {
        if (ZF0.readOnly = !0, Buffer.isBuffer(A)) return A;
        let B;
        if (A instanceof ArrayBuffer) B = new QF0(A);
        else if (ArrayBuffer.isView(A)) B = new QF0(A.buffer, A.byteOffset, A.byteLength);
        else B = Buffer.from(A), ZF0.readOnly = !1;
        return B
    }
    FO1.exports = {
        concat: Rn4,
        mask: uN2,
        toArrayBuffer: On4,
        toBuffer: ZF0,
        unmask: mN2
    };
    if (!process.env.WS_NO_BUFFER_UTIL) try {
        let A = (() => {
            throw new Error("Cannot require module " + "bufferutil");
        })();
        FO1.exports.mask = function(B, Q, Z, D, G) {
            if (G < 48) uN2(B, Q, Z, D, G);
            else A.mask(B, Q, Z, D, G)
        }, FO1.exports.unmask = function(B, Q) {
            if (B.length < 32) mN2(B, Q);
            else A.unmask(B, Q)
        }
    } catch (A) {}
});