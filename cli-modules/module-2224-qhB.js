var qhB = E((vj3, $hB) => {
    var KW = j4();
    BI1();
    KU();
    ZO0();
    j8();
    var ChB = WhB(),
        q$8 = ChB.publicKeyValidator,
        N$8 = ChB.privateKeyValidator;
    if (typeof FO0 === "undefined") FO0 = KW.jsbn.BigInteger;
    var FO0, IO0 = KW.util.ByteBuffer,
        CK = typeof Buffer === "undefined" ? Uint8Array : Buffer;
    KW.pki = KW.pki || {};
    $hB.exports = KW.pki.ed25519 = KW.ed25519 = KW.ed25519 || {};
    var L6 = KW.ed25519;
    L6.constants = {};
    L6.constants.PUBLIC_KEY_BYTE_LENGTH = 32;
    L6.constants.PRIVATE_KEY_BYTE_LENGTH = 64;
    L6.constants.SEED_BYTE_LENGTH = 32;
    L6.constants.SIGN_BYTE_LENGTH = 64;
    L6.constants.HASH_BYTE_LENGTH = 64;
    L6.generateKeyPair = function(A) {
        A = A || {};
        var B = A.seed;
        if (B === void 0) B = KW.random.getBytesSync(L6.constants.SEED_BYTE_LENGTH);
        else if (typeof B === "string") {
            if (B.length !== L6.constants.SEED_BYTE_LENGTH) throw new TypeError('"seed" must be ' + L6.constants.SEED_BYTE_LENGTH + " bytes in length.")
        } else if (!(B instanceof Uint8Array)) throw new TypeError('"seed" must be a node.js Buffer, Uint8Array, or a binary string.');
        B = gS({
            message: B,
            encoding: "binary"
        });
        var Q = new CK(L6.constants.PUBLIC_KEY_BYTE_LENGTH),
            Z = new CK(L6.constants.PRIVATE_KEY_BYTE_LENGTH);
        for (var D = 0; D < 32; ++D) Z[D] = B[D];
        return O$8(Q, Z), {
            publicKey: Q,
            privateKey: Z
        }
    };
    L6.privateKeyFromAsn1 = function(A) {
        var B = {},
            Q = [],
            Z = KW.asn1.validate(A, N$8, B, Q);
        if (!Z) {
            var D = new Error("Invalid Key.");
            throw D.errors = Q, D
        }
        var G = KW.asn1.derToOid(B.privateKeyOid),
            F = KW.oids.EdDSA25519;
        if (G !== F) throw new Error('Invalid OID "' + G + '"; OID must be "' + F + '".');
        var I = B.privateKey,
            Y = gS({
                message: KW.asn1.fromDer(I).value,
                encoding: "binary"
            });
        return {
            privateKeyBytes: Y
        }
    };
    L6.publicKeyFromAsn1 = function(A) {
        var B = {},
            Q = [],
            Z = KW.asn1.validate(A, q$8, B, Q);
        if (!Z) {
            var D = new Error("Invalid Key.");
            throw D.errors = Q, D
        }
        var G = KW.asn1.derToOid(B.publicKeyOid),
            F = KW.oids.EdDSA25519;
        if (G !== F) throw new Error('Invalid OID "' + G + '"; OID must be "' + F + '".');
        var I = B.ed25519PublicKey;
        if (I.length !== L6.constants.PUBLIC_KEY_BYTE_LENGTH) throw new Error("Key length is invalid.");
        return gS({
            message: I,
            encoding: "binary"
        })
    };
    L6.publicKeyFromPrivateKey = function(A) {
        A = A || {};
        var B = gS({
            message: A.privateKey,
            encoding: "binary"
        });
        if (B.length !== L6.constants.PRIVATE_KEY_BYTE_LENGTH) throw new TypeError('"options.privateKey" must have a byte length of ' + L6.constants.PRIVATE_KEY_BYTE_LENGTH);
        var Q = new CK(L6.constants.PUBLIC_KEY_BYTE_LENGTH);
        for (var Z = 0; Z < Q.length; ++Z) Q[Z] = B[32 + Z];
        return Q
    };
    L6.sign = function(A) {
        A = A || {};
        var B = gS(A),
            Q = gS({
                message: A.privateKey,
                encoding: "binary"
            });
        if (Q.length === L6.constants.SEED_BYTE_LENGTH) {
            var Z = L6.generateKeyPair({
                seed: Q
            });
            Q = Z.privateKey
        } else if (Q.length !== L6.constants.PRIVATE_KEY_BYTE_LENGTH) throw new TypeError('"options.privateKey" must have a byte length of ' + L6.constants.SEED_BYTE_LENGTH + " or " + L6.constants.PRIVATE_KEY_BYTE_LENGTH);
        var D = new CK(L6.constants.SIGN_BYTE_LENGTH + B.length);
        T$8(D, B, B.length, Q);
        var G = new CK(L6.constants.SIGN_BYTE_LENGTH);
        for (var F = 0; F < G.length; ++F) G[F] = D[F];
        return G
    };
    L6.verify = function(A) {
        A = A || {};
        var B = gS(A);
        if (A.signature === void 0) throw new TypeError('"options.signature" must be a node.js Buffer, a Uint8Array, a forge ByteBuffer, or a binary string.');
        var Q = gS({
            message: A.signature,
            encoding: "binary"
        });
        if (Q.length !== L6.constants.SIGN_BYTE_LENGTH) throw new TypeError('"options.signature" must have a byte length of ' + L6.constants.SIGN_BYTE_LENGTH);
        var Z = gS({
            message: A.publicKey,
            encoding: "binary"
        });
        if (Z.length !== L6.constants.PUBLIC_KEY_BYTE_LENGTH) throw new TypeError('"options.publicKey" must have a byte length of ' + L6.constants.PUBLIC_KEY_BYTE_LENGTH);
        var D = new CK(L6.constants.SIGN_BYTE_LENGTH + B.length),
            G = new CK(L6.constants.SIGN_BYTE_LENGTH + B.length),
            F;
        for (F = 0; F < L6.constants.SIGN_BYTE_LENGTH; ++F) D[F] = Q[F];
        for (F = 0; F < B.length; ++F) D[F + L6.constants.SIGN_BYTE_LENGTH] = B[F];
        return P$8(G, D, D.length, Z) >= 0
    };

    function gS(A) {
        var B = A.message;
        if (B instanceof Uint8Array || B instanceof CK) return B;
        var Q = A.encoding;
        if (B === void 0)
            if (A.md) B = A.md.digest().getBytes(), Q = "binary";
            else throw new TypeError('"options.message" or "options.md" not specified.');
        if (typeof B === "string" && !Q) throw new TypeError('"options.encoding" must be "binary" or "utf8".');
        if (typeof B === "string") {
            if (typeof Buffer !== "undefined") return Buffer.from(B, Q);
            B = new IO0(B, Q)
        } else if (!(B instanceof IO0)) throw new TypeError('"options.message" must be a node.js Buffer, a Uint8Array, a forge ByteBuffer, or a string with "options.encoding" specifying its encoding.');
        var Z = new CK(B.length());
        for (var D = 0; D < Z.length; ++D) Z[D] = B.at(D);
        return Z
    }
    var YO0 = VQ(),
        jh1 = VQ([1]),
        L$8 = VQ([30883, 4953, 19914, 30187, 55467, 16705, 2637, 112, 59544, 30585, 16505, 36039, 65139, 11119, 27886, 20995]),
        M$8 = VQ([61785, 9906, 39828, 60374, 45398, 33411, 5274, 224, 53552, 61171, 33010, 6542, 64743, 22239, 55772, 9222]),
        JhB = VQ([54554, 36645, 11616, 51542, 42930, 38181, 51040, 26924, 56412, 64982, 57905, 49316, 21502, 52590, 14035, 8553]),
        XhB = VQ([26200, 26214, 26214, 26214, 26214, 26214, 26214, 26214, 26214, 26214, 26214, 26214, 26214, 26214, 26214, 26214]),
        DO0 = new Float64Array([237, 211, 245, 92, 26, 99, 18, 88, 214, 156, 247, 162, 222, 249, 222, 20, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 16]),
        R$8 = VQ([41136, 18958, 6951, 50414, 58488, 44335, 6150, 12099, 55207, 15867, 153, 11085, 57099, 20417, 9344, 11139]);

    function II1(A, B) {
        var Q = KW.md.sha512.create(),
            Z = new IO0(A);
        Q.update(Z.getBytes(B), "binary");
        var D = Q.digest().getBytes();
        if (typeof Buffer !== "undefined") return Buffer.from(D, "binary");
        var G = new CK(L6.constants.HASH_BYTE_LENGTH);
        for (var F = 0; F < 64; ++F) G[F] = D.charCodeAt(F);
        return G
    }

    function O$8(A, B) {
        var Q = [VQ(), VQ(), VQ(), VQ()],
            Z, D = II1(B, 32);
        D[0] &= 248, D[31] &= 127, D[31] |= 64, VO0(Q, D), XO0(A, Q);
        for (Z = 0; Z < 32; ++Z) B[Z + 32] = A[Z];
        return 0
    }

    function T$8(A, B, Q, Z) {
        var D, G, F = new Float64Array(64),
            I = [VQ(), VQ(), VQ(), VQ()],
            Y = II1(Z, 32);
        Y[0] &= 248, Y[31] &= 127, Y[31] |= 64;
        var W = Q + 64;
        for (D = 0; D < Q; ++D) A[64 + D] = B[D];
        for (D = 0; D < 32; ++D) A[32 + D] = Y[32 + D];
        var J = II1(A.subarray(32), Q + 32);
        WO0(J), VO0(I, J), XO0(A, I);
        for (D = 32; D < 64; ++D) A[D] = Z[D];
        var X = II1(A, Q + 64);
        WO0(X);
        for (D = 32; D < 64; ++D) F[D] = 0;
        for (D = 0; D < 32; ++D) F[D] = J[D];
        for (D = 0; D < 32; ++D)
            for (G = 0; G < 32; G++) F[D + G] += X[D] * Y[G];
        return HhB(A.subarray(32), F), W
    }

    function P$8(A, B, Q, Z) {
        var D, G, F = new CK(32),
            I = [VQ(), VQ(), VQ(), VQ()],
            Y = [VQ(), VQ(), VQ(), VQ()];
        if (G = -1, Q < 64) return -1;
        if (S$8(Y, Z)) return -1;
        for (D = 0; D < Q; ++D) A[D] = B[D];
        for (D = 0; D < 32; ++D) A[D + 32] = Z[D];
        var W = II1(A, Q);
        if (WO0(W), UhB(I, Y, W), VO0(Y, B.subarray(32)), JO0(I, Y), XO0(F, I), Q -= 64, zhB(B, 0, F, 0)) {
            for (D = 0; D < Q; ++D) A[D] = 0;
            return -1
        }
        for (D = 0; D < Q; ++D) A[D] = B[D + 64];
        return G = Q, G
    }

    function HhB(A, B) {
        var Q, Z, D, G;
        for (Z = 63; Z >= 32; --Z) {
            Q = 0;
            for (D = Z - 32, G = Z - 12; D < G; ++D) B[D] += Q - 16 * B[Z] * DO0[D - (Z - 32)], Q = B[D] + 128 >> 8, B[D] -= Q * 256;
            B[D] += Q, B[Z] = 0
        }
        Q = 0;
        for (D = 0; D < 32; ++D) B[D] += Q - (B[31] >> 4) * DO0[D], Q = B[D] >> 8, B[D] &= 255;
        for (D = 0; D < 32; ++D) B[D] -= Q * DO0[D];
        for (Z = 0; Z < 32; ++Z) B[Z + 1] += B[Z] >> 8, A[Z] = B[Z] & 255
    }

    function WO0(A) {
        var B = new Float64Array(64);
        for (var Q = 0; Q < 64; ++Q) B[Q] = A[Q], A[Q] = 0;
        HhB(A, B)
    }

    function JO0(A, B) {
        var Q = VQ(),
            Z = VQ(),
            D = VQ(),
            G = VQ(),
            F = VQ(),
            I = VQ(),
            Y = VQ(),
            W = VQ(),
            J = VQ();
        t01(Q, A[1], A[0]), t01(J, B[1], B[0]), c3(Q, Q, J), o01(Z, A[0], A[1]), o01(J, B[0], B[1]), c3(Z, Z, J), c3(D, A[3], B[3]), c3(D, D, M$8), c3(G, A[2], B[2]), o01(G, G, G), t01(F, Z, Q), t01(I, G, D), o01(Y, G, D), o01(W, Z, Q), c3(A[0], F, I), c3(A[1], W, Y), c3(A[2], Y, I), c3(A[3], F, W)
    }

    function VhB(A, B, Q) {
        for (var Z = 0; Z < 4; ++Z) whB(A[Z], B[Z], Q)
    }

    function XO0(A, B) {
        var Q = VQ(),
            Z = VQ(),
            D = VQ();
        _$8(D, B[2]), c3(Q, B[0], D), c3(Z, B[1], D), yh1(A, Z), A[31] ^= EhB(Q) << 7
    }

    function yh1(A, B) {
        var Q, Z, D, G = VQ(),
            F = VQ();
        for (Q = 0; Q < 16; ++Q) F[Q] = B[Q];
        GO0(F), GO0(F), GO0(F);
        for (Z = 0; Z < 2; ++Z) {
            G[0] = F[0] - 65517;
            for (Q = 1; Q < 15; ++Q) G[Q] = F[Q] - 65535 - (G[Q - 1] >> 16 & 1), G[Q - 1] &= 65535;
            G[15] = F[15] - 32767 - (G[14] >> 16 & 1), D = G[15] >> 16 & 1, G[14] &= 65535, whB(F, G, 1 - D)
        }
        for (Q = 0; Q < 16; Q++) A[2 * Q] = F[Q] & 255, A[2 * Q + 1] = F[Q] >> 8
    }

    function S$8(A, B) {
        var Q = VQ(),
            Z = VQ(),
            D = VQ(),
            G = VQ(),
            F = VQ(),
            I = VQ(),
            Y = VQ();
        if (Cb(A[2], jh1), j$8(A[1], B), dd(D, A[1]), c3(G, D, L$8), t01(D, D, A[2]), o01(G, A[2], G), dd(F, G), dd(I, F), c3(Y, I, F), c3(Q, Y, D), c3(Q, Q, G), y$8(Q, Q), c3(Q, Q, D), c3(Q, Q, G), c3(Q, Q, G), c3(A[0], Q, G), dd(Z, A[0]), c3(Z, Z, G), KhB(Z, D)) c3(A[0], A[0], R$8);
        if (dd(Z, A[0]), c3(Z, Z, G), KhB(Z, D)) return -1;
        if (EhB(A[0]) === B[31] >> 7) t01(A[0], YO0, A[0]);
        return c3(A[3], A[0], A[1]), 0
    }

    function j$8(A, B) {
        var Q;
        for (Q = 0; Q < 16; ++Q) A[Q] = B[2 * Q] + (B[2 * Q + 1] << 8);
        A[15] &= 32767
    }

    function y$8(A, B) {
        var Q = VQ(),
            Z;
        for (Z = 0; Z < 16; ++Z) Q[Z] = B[Z];
        for (Z = 250; Z >= 0; --Z)
            if (dd(Q, Q), Z !== 1) c3(Q, Q, B);
        for (Z = 0; Z < 16; ++Z) A[Z] = Q[Z]
    }

    function KhB(A, B) {
        var Q = new CK(32),
            Z = new CK(32);
        return yh1(Q, A), yh1(Z, B), zhB(Q, 0, Z, 0)
    }

    function zhB(A, B, Q, Z) {
        return k$8(A, B, Q, Z, 32)
    }

    function k$8(A, B, Q, Z, D) {
        var G, F = 0;
        for (G = 0; G < D; ++G) F |= A[B + G] ^ Q[Z + G];
        return (1 & F - 1 >>> 8) - 1
    }

    function EhB(A) {
        var B = new CK(32);
        return yh1(B, A), B[0] & 1
    }

    function UhB(A, B, Q) {
        var Z, D;
        Cb(A[0], YO0), Cb(A[1], jh1), Cb(A[2], jh1), Cb(A[3], YO0);
        for (D = 255; D >= 0; --D) Z = Q[D / 8 | 0] >> (D & 7) & 1, VhB(A, B, Z), JO0(B, A), JO0(A, A), VhB(A, B, Z)
    }

    function VO0(A, B) {
        var Q = [VQ(), VQ(), VQ(), VQ()];
        Cb(Q[0], JhB), Cb(Q[1], XhB), Cb(Q[2], jh1), c3(Q[3], JhB, XhB), UhB(A, Q, B)
    }

    function Cb(A, B) {
        var Q;
        for (Q = 0; Q < 16; Q++) A[Q] = B[Q] | 0
    }

    function _$8(A, B) {
        var Q = VQ(),
            Z;
        for (Z = 0; Z < 16; ++Z) Q[Z] = B[Z];
        for (Z = 253; Z >= 0; --Z)
            if (dd(Q, Q), Z !== 2 && Z !== 4) c3(Q, Q, B);
        for (Z = 0; Z < 16; ++Z) A[Z] = Q[Z]
    }

    function GO0(A) {
        var B, Q, Z = 1;
        for (B = 0; B < 16; ++B) Q = A[B] + Z + 65535, Z = Math.floor(Q / 65536), A[B] = Q - Z * 65536;
        A[0] += Z - 1 + 37 * (Z - 1)
    }

    function whB(A, B, Q) {
        var Z, D = ~(Q - 1);
        for (var G = 0; G < 16; ++G) Z = D & (A[G] ^ B[G]), A[G] ^= Z, B[G] ^= Z
    }

    function VQ(A) {
        var B, Q = new Float64Array(16);
        if (A)
            for (B = 0; B < A.length; ++B) Q[B] = A[B];
        return Q
    }

    function o01(A, B, Q) {
        for (var Z = 0; Z < 16; ++Z) A[Z] = B[Z] + Q[Z]
    }

    function t01(A, B, Q) {
        for (var Z = 0; Z < 16; ++Z) A[Z] = B[Z] - Q[Z]
    }

    function dd(A, B) {
        c3(A, B, B)
    }

    function c3(A, B, Q) {
        var Z, D, G = 0,
            F = 0,
            I = 0,
            Y = 0,
            W = 0,
            J = 0,
            X = 0,
            V = 0,
            K = 0,
            C = 0,
            H = 0,
            z = 0,
            $ = 0,
            L = 0,
            N = 0,
            R = 0,
            O = 0,
            P = 0,
            j = 0,
            b = 0,
            y = 0,
            c = 0,
            h = 0,
            a = 0,
            n = 0,
            k = 0,
            e = 0,
            z1 = 0,
            K1 = 0,
            y1 = 0,
            J0 = 0,
            F0 = Q[0],
            d1 = Q[1],
            H1 = Q[2],
            Z1 = Q[3],
            q1 = Q[4],
            O1 = Q[5],
            Q0 = Q[6],
            I0 = Q[7],
            B0 = Q[8],
            t = Q[9],
            B1 = Q[10],
            I1 = Q[11],
            E1 = Q[12],
            T1 = Q[13],
            Q1 = Q[14],
            v1 = Q[15];
        Z = B[0], G += Z * F0, F += Z * d1, I += Z * H1, Y += Z * Z1, W += Z * q1, J += Z * O1, X += Z * Q0, V += Z * I0, K += Z * B0, C += Z * t, H += Z * B1, z += Z * I1, $ += Z * E1, L += Z * T1, N += Z * Q1, R += Z * v1, Z = B[1], F += Z * F0, I += Z * d1, Y += Z * H1, W += Z * Z1, J += Z * q1, X += Z * O1, V += Z * Q0, K += Z * I0, C += Z * B0, H += Z * t, z += Z * B1, $ += Z * I1, L += Z * E1, N += Z * T1, R += Z * Q1, O += Z * v1, Z = B[2], I += Z * F0, Y += Z * d1, W += Z * H1, J += Z * Z1, X += Z * q1, V += Z * O1, K += Z * Q0, C += Z * I0, H += Z * B0, z += Z * t, $ += Z * B1, L += Z * I1, N += Z * E1, R += Z * T1, O += Z * Q1, P += Z * v1, Z = B[3], Y += Z * F0, W += Z * d1, J += Z * H1, X += Z * Z1, V += Z * q1, K += Z * O1, C += Z * Q0, H += Z * I0, z += Z * B0, $ += Z * t, L += Z * B1, N += Z * I1, R += Z * E1, O += Z * T1, P += Z * Q1, j += Z * v1, Z = B[4], W += Z * F0, J += Z * d1, X += Z * H1, V += Z * Z1, K += Z * q1, C += Z * O1, H += Z * Q0, z += Z * I0, $ += Z * B0, L += Z * t, N += Z * B1, R += Z * I1, O += Z * E1, P += Z * T1, j += Z * Q1, b += Z * v1, Z = B[5], J += Z * F0, X += Z * d1, V += Z * H1, K += Z * Z1, C += Z * q1, H += Z * O1, z += Z * Q0, $ += Z * I0, L += Z * B0, N += Z * t, R += Z * B1, O += Z * I1, P += Z * E1, j += Z * T1, b += Z * Q1, y += Z * v1, Z = B[6], X += Z * F0, V += Z * d1, K += Z * H1, C += Z * Z1, H += Z * q1, z += Z * O1, $ += Z * Q0, L += Z * I0, N += Z * B0, R += Z * t, O += Z * B1, P += Z * I1, j += Z * E1, b += Z * T1, y += Z * Q1, c += Z * v1, Z = B[7], V += Z * F0, K += Z * d1, C += Z * H1, H += Z * Z1, z += Z * q1, $ += Z * O1, L += Z * Q0, N += Z * I0, R += Z * B0, O += Z * t, P += Z * B1, j += Z * I1, b += Z * E1, y += Z * T1, c += Z * Q1, h += Z * v1, Z = B[8], K += Z * F0, C += Z * d1, H += Z * H1, z += Z * Z1, $ += Z * q1, L += Z * O1, N += Z * Q0, R += Z * I0, O += Z * B0, P += Z * t, j += Z * B1, b += Z * I1, y += Z * E1, c += Z * T1, h += Z * Q1, a += Z * v1, Z = B[9], C += Z * F0, H += Z * d1, z += Z * H1, $ += Z * Z1, L += Z * q1, N += Z * O1, R += Z * Q0, O += Z * I0, P += Z * B0, j += Z * t, b += Z * B1, y += Z * I1, c += Z * E1, h += Z * T1, a += Z * Q1, n += Z * v1, Z = B[10], H += Z * F0, z += Z * d1, $ += Z * H1, L += Z * Z1, N += Z * q1, R += Z * O1, O += Z * Q0, P += Z * I0, j += Z * B0, b += Z * t, y += Z * B1, c += Z * I1, h += Z * E1, a += Z * T1, n += Z * Q1, k += Z * v1, Z = B[11], z += Z * F0, $ += Z * d1, L += Z * H1, N += Z * Z1, R += Z * q1, O += Z * O1, P += Z * Q0, j += Z * I0, b += Z * B0, y += Z * t, c += Z * B1, h += Z * I1, a += Z * E1, n += Z * T1, k += Z * Q1, e += Z * v1, Z = B[12], $ += Z * F0, L += Z * d1, N += Z * H1, R += Z * Z1, O += Z * q1, P += Z * O1, j += Z * Q0, b += Z * I0, y += Z * B0, c += Z * t, h += Z * B1, a += Z * I1, n += Z * E1, k += Z * T1, e += Z * Q1, z1 += Z * v1, Z = B[13], L += Z * F0, N += Z * d1, R += Z * H1, O += Z * Z1, P += Z * q1, j += Z * O1, b += Z * Q0, y += Z * I0, c += Z * B0, h += Z * t, a += Z * B1, n += Z * I1, k += Z * E1, e += Z * T1, z1 += Z * Q1, K1 += Z * v1, Z = B[14], N += Z * F0, R += Z * d1, O += Z * H1, P += Z * Z1, j += Z * q1, b += Z * O1, y += Z * Q0, c += Z * I0, h += Z * B0, a += Z * t, n += Z * B1, k += Z * I1, e += Z * E1, z1 += Z * T1, K1 += Z * Q1, y1 += Z * v1, Z = B[15], R += Z * F0, O += Z * d1, P += Z * H1, j += Z * Z1, b += Z * q1, y += Z * O1, c += Z * Q0, h += Z * I0, a += Z * B0, n += Z * t, k += Z * B1, e += Z * I1, z1 += Z * E1, K1 += Z * T1, y1 += Z * Q1, J0 += Z * v1, G += 38 * O, F += 38 * P, I += 38 * j, Y += 38 * b, W += 38 * y, J += 38 * c, X += 38 * h, V += 38 * a, K += 38 * n, C += 38 * k, H += 38 * e, z += 38 * z1, $ += 38 * K1, L += 38 * y1, N += 38 * J0, D = 1, Z = G + D + 65535, D = Math.floor(Z / 65536), G = Z - D * 65536, Z = F + D + 65535, D = Math.floor(Z / 65536), F = Z - D * 65536, Z = I + D + 65535, D = Math.floor(Z / 65536), I = Z - D * 65536, Z = Y + D + 65535, D = Math.floor(Z / 65536), Y = Z - D * 65536, Z = W + D + 65535, D = Math.floor(Z / 65536), W = Z - D * 65536, Z = J + D + 65535, D = Math.floor(Z / 65536), J = Z - D * 65536, Z = X + D + 65535, D = Math.floor(Z / 65536), X = Z - D * 65536, Z = V + D + 65535, D = Math.floor(Z / 65536), V = Z - D * 65536, Z = K + D + 65535, D = Math.floor(Z / 65536), K = Z - D * 65536, Z = C + D + 65535, D = Math.floor(Z / 65536), C = Z - D * 65536, Z = H + D + 65535, D = Math.floor(Z / 65536), H = Z - D * 65536, Z = z + D + 65535, D = Math.floor(Z / 65536), z = Z - D * 65536, Z = $ + D + 65535, D = Math.floor(Z / 65536), $ = Z - D * 65536, Z = L + D + 65535, D = Math.floor(Z / 65536), L = Z - D * 65536, Z = N + D + 65535, D = Math.floor(Z / 65536), N = Z - D * 65536, Z = R + D + 65535, D = Math.floor(Z / 65536), R = Z - D * 65536, G += D - 1 + 37 * (D - 1), D = 1, Z = G + D + 65535, D = Math.floor(Z / 65536), G = Z - D * 65536, Z = F + D + 65535, D = Math.floor(Z / 65536), F = Z - D * 65536, Z = I + D + 65535, D = Math.floor(Z / 65536), I = Z - D * 65536, Z = Y + D + 65535, D = Math.floor(Z / 65536), Y = Z - D * 65536, Z = W + D + 65535, D = Math.floor(Z / 65536), W = Z - D * 65536, Z = J + D + 65535, D = Math.floor(Z / 65536), J = Z - D * 65536, Z = X + D + 65535, D = Math.floor(Z / 65536), X = Z - D * 65536, Z = V + D + 65535, D = Math.floor(Z / 65536), V = Z - D * 65536, Z = K + D + 65535, D = Math.floor(Z / 65536), K = Z - D * 65536, Z = C + D + 65535, D = Math.floor(Z / 65536), C = Z - D * 65536, Z = H + D + 65535, D = Math.floor(Z / 65536), H = Z - D * 65536, Z = z + D + 65535, D = Math.floor(Z / 65536), z = Z - D * 65536, Z = $ + D + 65535, D = Math.floor(Z / 65536), $ = Z - D * 65536, Z = L + D + 65535, D = Math.floor(Z / 65536), L = Z - D * 65536, Z = N + D + 65535, D = Math.floor(Z / 65536), N = Z - D * 65536, Z = R + D + 65535, D = Math.floor(Z / 65536), R = Z - D * 65536, G += D - 1 + 37 * (D - 1), A[0] = G, A[1] = F, A[2] = I, A[3] = Y, A[4] = W, A[5] = J, A[6] = X, A[7] = V, A[8] = K, A[9] = C, A[10] = H, A[11] = z, A[12] = $, A[13] = L, A[14] = N, A[15] = R
    }
});