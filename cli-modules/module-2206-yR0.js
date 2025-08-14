var yR0 = E((Ej3, IfB) => {
    var KK = j4();
    j8();
    var jR0 = [217, 120, 249, 196, 25, 221, 181, 237, 40, 233, 253, 121, 74, 160, 216, 157, 198, 126, 55, 131, 43, 118, 83, 142, 98, 76, 100, 136, 68, 139, 251, 162, 23, 154, 89, 245, 135, 179, 79, 19, 97, 69, 109, 141, 9, 129, 125, 50, 189, 143, 64, 235, 134, 183, 123, 11, 240, 149, 33, 34, 92, 107, 78, 130, 84, 214, 101, 147, 206, 96, 178, 28, 115, 86, 192, 20, 167, 140, 241, 220, 18, 117, 202, 31, 59, 190, 228, 209, 66, 61, 212, 48, 163, 60, 182, 38, 111, 191, 14, 218, 70, 105, 7, 87, 39, 242, 29, 155, 188, 148, 67, 3, 248, 17, 199, 246, 144, 239, 62, 231, 6, 195, 213, 47, 200, 102, 30, 215, 8, 232, 234, 222, 128, 82, 238, 247, 132, 170, 114, 172, 53, 77, 106, 42, 150, 26, 210, 113, 90, 21, 73, 116, 75, 159, 208, 94, 4, 24, 164, 236, 194, 224, 65, 110, 15, 81, 203, 204, 36, 145, 175, 80, 161, 244, 112, 57, 153, 124, 58, 133, 35, 184, 180, 122, 252, 2, 54, 91, 37, 85, 151, 49, 45, 93, 250, 152, 227, 138, 146, 174, 5, 223, 41, 16, 103, 108, 186, 201, 211, 0, 230, 207, 225, 158, 168, 44, 99, 22, 1, 63, 88, 226, 137, 169, 13, 56, 52, 27, 171, 51, 255, 176, 187, 72, 12, 95, 185, 177, 205, 46, 197, 243, 219, 71, 229, 165, 156, 119, 10, 166, 32, 104, 254, 127, 193, 173],
        GfB = [1, 2, 3, 5],
        RE8 = function(A, B) {
            return A << B & 65535 | (A & 65535) >> 16 - B
        },
        OE8 = function(A, B) {
            return (A & 65535) >> B | A << 16 - B & 65535
        };
    IfB.exports = KK.rc2 = KK.rc2 || {};
    KK.rc2.expandKey = function(A, B) {
        if (typeof A === "string") A = KK.util.createBuffer(A);
        B = B || 128;
        var Q = A,
            Z = A.length(),
            D = B,
            G = Math.ceil(D / 8),
            F = 255 >> (D & 7),
            I;
        for (I = Z; I < 128; I++) Q.putByte(jR0[Q.at(I - 1) + Q.at(I - Z) & 255]);
        Q.setAt(128 - G, jR0[Q.at(128 - G) & F]);
        for (I = 127 - G; I >= 0; I--) Q.setAt(I, jR0[Q.at(I + 1) ^ Q.at(I + G)]);
        return Q
    };
    var FfB = function(A, B, Q) {
        var Z = !1,
            D = null,
            G = null,
            F = null,
            I, Y, W, J, X = [];
        A = KK.rc2.expandKey(A, B);
        for (W = 0; W < 64; W++) X.push(A.getInt16Le());
        if (Q) I = function(C) {
            for (W = 0; W < 4; W++) C[W] += X[J] + (C[(W + 3) % 4] & C[(W + 2) % 4]) + (~C[(W + 3) % 4] & C[(W + 1) % 4]), C[W] = RE8(C[W], GfB[W]), J++
        }, Y = function(C) {
            for (W = 0; W < 4; W++) C[W] += X[C[(W + 3) % 4] & 63]
        };
        else I = function(C) {
            for (W = 3; W >= 0; W--) C[W] = OE8(C[W], GfB[W]), C[W] -= X[J] + (C[(W + 3) % 4] & C[(W + 2) % 4]) + (~C[(W + 3) % 4] & C[(W + 1) % 4]), J--
        }, Y = function(C) {
            for (W = 3; W >= 0; W--) C[W] -= X[C[(W + 3) % 4] & 63]
        };
        var V = function(C) {
                var H = [];
                for (W = 0; W < 4; W++) {
                    var z = D.getInt16Le();
                    if (F !== null)
                        if (Q) z ^= F.getInt16Le();
                        else F.putInt16Le(z);
                    H.push(z & 65535)
                }
                J = Q ? 0 : 63;
                for (var $ = 0; $ < C.length; $++)
                    for (var L = 0; L < C[$][0]; L++) C[$][1](H);
                for (W = 0; W < 4; W++) {
                    if (F !== null)
                        if (Q) F.putInt16Le(H[W]);
                        else H[W] ^= F.getInt16Le();
                    G.putInt16Le(H[W])
                }
            },
            K = null;
        return K = {
            start: function(C, H) {
                if (C) {
                    if (typeof C === "string") C = KK.util.createBuffer(C)
                }
                Z = !1, D = KK.util.createBuffer(), G = H || new KK.util.createBuffer, F = C, K.output = G
            },
            update: function(C) {
                if (!Z) D.putBuffer(C);
                while (D.length() >= 8) V([
                    [5, I],
                    [1, Y],
                    [6, I],
                    [1, Y],
                    [5, I]
                ])
            },
            finish: function(C) {
                var H = !0;
                if (Q)
                    if (C) H = C(8, D, !Q);
                    else {
                        var z = D.length() === 8 ? 8 : 8 - D.length();
                        D.fillWithByte(z, z)
                    } if (H) Z = !0, K.update();
                if (!Q) {
                    if (H = D.length() === 0, H)
                        if (C) H = C(8, G, !Q);
                        else {
                            var $ = G.length(),
                                L = G.at($ - 1);
                            if (L > $) H = !1;
                            else G.truncate(L)
                        }
                }
                return H
            }
        }, K
    };
    KK.rc2.startEncrypting = function(A, B, Q) {
        var Z = KK.rc2.createEncryptionCipher(A, 128);
        return Z.start(B, Q), Z
    };
    KK.rc2.createEncryptionCipher = function(A, B) {
        return FfB(A, B, !0)
    };
    KK.rc2.startDecrypting = function(A, B, Q) {
        var Z = KK.rc2.createDecryptionCipher(A, 128);
        return Z.start(B, Q), Z
    };
    KK.rc2.createDecryptionCipher = function(A, B) {
        return FfB(A, B, !1)
    }
});