var Fb = E((Gj3, hbB) => {
    var X7 = j4();
    Gh1();
    $R0();
    j8();
    hbB.exports = X7.aes = X7.aes || {};
    X7.aes.startEncrypting = function(A, B, Q, Z) {
        var D = Yh1({
            key: A,
            output: Q,
            decrypt: !1,
            mode: Z
        });
        return D.start(B), D
    };
    X7.aes.createEncryptionCipher = function(A, B) {
        return Yh1({
            key: A,
            output: null,
            decrypt: !1,
            mode: B
        })
    };
    X7.aes.startDecrypting = function(A, B, Q, Z) {
        var D = Yh1({
            key: A,
            output: Q,
            decrypt: !0,
            mode: Z
        });
        return D.start(B), D
    };
    X7.aes.createDecryptionCipher = function(A, B) {
        return Yh1({
            key: A,
            output: null,
            decrypt: !0,
            mode: B
        })
    };
    X7.aes.Algorithm = function(A, B) {
        if (!LR0) bbB();
        var Q = this;
        Q.name = A, Q.mode = new B({
            blockSize: 16,
            cipher: {
                encrypt: function(Z, D) {
                    return NR0(Q._w, Z, D, !1)
                },
                decrypt: function(Z, D) {
                    return NR0(Q._w, Z, D, !0)
                }
            }
        }), Q._init = !1
    };
    X7.aes.Algorithm.prototype.initialize = function(A) {
        if (this._init) return;
        var B = A.key,
            Q;
        if (typeof B === "string" && (B.length === 16 || B.length === 24 || B.length === 32)) B = X7.util.createBuffer(B);
        else if (X7.util.isArray(B) && (B.length === 16 || B.length === 24 || B.length === 32)) {
            Q = B, B = X7.util.createBuffer();
            for (var Z = 0; Z < Q.length; ++Z) B.putByte(Q[Z])
        }
        if (!X7.util.isArray(B)) {
            Q = B, B = [];
            var D = Q.length();
            if (D === 16 || D === 24 || D === 32) {
                D = D >>> 2;
                for (var Z = 0; Z < D; ++Z) B.push(Q.getInt32())
            }
        }
        if (!X7.util.isArray(B) || !(B.length === 4 || B.length === 6 || B.length === 8)) throw new Error("Invalid key parameter.");
        var G = this.mode.name,
            F = ["CFB", "OFB", "CTR", "GCM"].indexOf(G) !== -1;
        this._w = fbB(B, A.decrypt && !F), this._init = !0
    };
    X7.aes._expandKey = function(A, B) {
        if (!LR0) bbB();
        return fbB(A, B)
    };
    X7.aes._updateBlock = NR0;
    m01("AES-ECB", X7.cipher.modes.ecb);
    m01("AES-CBC", X7.cipher.modes.cbc);
    m01("AES-CFB", X7.cipher.modes.cfb);
    m01("AES-OFB", X7.cipher.modes.ofb);
    m01("AES-CTR", X7.cipher.modes.ctr);
    m01("AES-GCM", X7.cipher.modes.gcm);

    function m01(A, B) {
        var Q = function() {
            return new X7.aes.Algorithm(A, B)
        };
        X7.cipher.registerAlgorithm(A, Q)
    }
    var LR0 = !1,
        u01 = 4,
        OX, qR0, vbB, xd, r$;

    function bbB() {
        LR0 = !0, vbB = [0, 1, 2, 4, 8, 16, 32, 64, 128, 27, 54];
        var A = new Array(256);
        for (var B = 0; B < 128; ++B) A[B] = B << 1, A[B + 128] = B + 128 << 1 ^ 283;
        OX = new Array(256), qR0 = new Array(256), xd = new Array(4), r$ = new Array(4);
        for (var B = 0; B < 4; ++B) xd[B] = new Array(256), r$[B] = new Array(256);
        var Q = 0,
            Z = 0,
            D, G, F, I, Y, W, J;
        for (var B = 0; B < 256; ++B) {
            I = Z ^ Z << 1 ^ Z << 2 ^ Z << 3 ^ Z << 4, I = I >> 8 ^ I & 255 ^ 99, OX[Q] = I, qR0[I] = Q, Y = A[I], D = A[Q], G = A[D], F = A[G], W = Y << 24 ^ I << 16 ^ I << 8 ^ (I ^ Y), J = (D ^ G ^ F) << 24 ^ (Q ^ F) << 16 ^ (Q ^ G ^ F) << 8 ^ (Q ^ D ^ F);
            for (var X = 0; X < 4; ++X) xd[X][Q] = W, r$[X][I] = J, W = W << 24 | W >>> 8, J = J << 24 | J >>> 8;
            if (Q === 0) Q = Z = 1;
            else Q = D ^ A[A[A[D ^ F]]], Z ^= A[A[Z]]
        }
    }

    function fbB(A, B) {
        var Q = A.slice(0),
            Z, D = 1,
            G = Q.length,
            F = G + 6 + 1,
            I = u01 * F;
        for (var Y = G; Y < I; ++Y) {
            if (Z = Q[Y - 1], Y % G === 0) Z = OX[Z >>> 16 & 255] << 24 ^ OX[Z >>> 8 & 255] << 16 ^ OX[Z & 255] << 8 ^ OX[Z >>> 24] ^ vbB[D] << 24, D++;
            else if (G > 6 && Y % G === 4) Z = OX[Z >>> 24] << 24 ^ OX[Z >>> 16 & 255] << 16 ^ OX[Z >>> 8 & 255] << 8 ^ OX[Z & 255];
            Q[Y] = Q[Y - G] ^ Z
        }
        if (B) {
            var W, J = r$[0],
                X = r$[1],
                V = r$[2],
                K = r$[3],
                C = Q.slice(0);
            I = Q.length;
            for (var Y = 0, H = I - u01; Y < I; Y += u01, H -= u01)
                if (Y === 0 || Y === I - u01) C[Y] = Q[H], C[Y + 1] = Q[H + 3], C[Y + 2] = Q[H + 2], C[Y + 3] = Q[H + 1];
                else
                    for (var z = 0; z < u01; ++z) W = Q[H + z], C[Y + (3 & -z)] = J[OX[W >>> 24]] ^ X[OX[W >>> 16 & 255]] ^ V[OX[W >>> 8 & 255]] ^ K[OX[W & 255]];
            Q = C
        }
        return Q
    }

    function NR0(A, B, Q, Z) {
        var D = A.length / 4 - 1,
            G, F, I, Y, W;
        if (Z) G = r$[0], F = r$[1], I = r$[2], Y = r$[3], W = qR0;
        else G = xd[0], F = xd[1], I = xd[2], Y = xd[3], W = OX;
        var J, X, V, K, C, H, z;
        J = B[0] ^ A[0], X = B[Z ? 3 : 1] ^ A[1], V = B[2] ^ A[2], K = B[Z ? 1 : 3] ^ A[3];
        var $ = 3;
        for (var L = 1; L < D; ++L) C = G[J >>> 24] ^ F[X >>> 16 & 255] ^ I[V >>> 8 & 255] ^ Y[K & 255] ^ A[++$], H = G[X >>> 24] ^ F[V >>> 16 & 255] ^ I[K >>> 8 & 255] ^ Y[J & 255] ^ A[++$], z = G[V >>> 24] ^ F[K >>> 16 & 255] ^ I[J >>> 8 & 255] ^ Y[X & 255] ^ A[++$], K = G[K >>> 24] ^ F[J >>> 16 & 255] ^ I[X >>> 8 & 255] ^ Y[V & 255] ^ A[++$], J = C, X = H, V = z;
        Q[0] = W[J >>> 24] << 24 ^ W[X >>> 16 & 255] << 16 ^ W[V >>> 8 & 255] << 8 ^ W[K & 255] ^ A[++$], Q[Z ? 3 : 1] = W[X >>> 24] << 24 ^ W[V >>> 16 & 255] << 16 ^ W[K >>> 8 & 255] << 8 ^ W[J & 255] ^ A[++$], Q[2] = W[V >>> 24] << 24 ^ W[K >>> 16 & 255] << 16 ^ W[J >>> 8 & 255] << 8 ^ W[X & 255] ^ A[++$], Q[Z ? 1 : 3] = W[K >>> 24] << 24 ^ W[J >>> 16 & 255] << 16 ^ W[X >>> 8 & 255] << 8 ^ W[V & 255] ^ A[++$]
    }

    function Yh1(A) {
        A = A || {};
        var B = (A.mode || "CBC").toUpperCase(),
            Q = "AES-" + B,
            Z;
        if (A.decrypt) Z = X7.cipher.createDecipher(Q, A.key);
        else Z = X7.cipher.createCipher(Q, A.key);
        var D = Z.start;
        return Z.start = function(G, F) {
            var I = null;
            if (F instanceof X7.util.ByteBuffer) I = F, F = {};
            F = F || {}, F.output = I, F.iv = G, D.call(Z, F)
        }, Z
    }
});