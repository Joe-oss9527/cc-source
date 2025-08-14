var Xw0 = E((c93, _wB) => {
    var xx1 = w11().Buffer,
        SwB = TwB(),
        vx1 = 128,
        jwB = 0,
        V28 = 32,
        K28 = 16,
        C28 = 2,
        ywB = K28 | V28 | jwB << 6,
        bx1 = C28 | jwB << 6;

    function H28(A) {
        return A.replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_")
    }

    function kwB(A) {
        if (xx1.isBuffer(A)) return A;
        else if (typeof A === "string") return xx1.from(A, "base64");
        throw new TypeError("ECDSA signature must be a Base64 string or a Buffer")
    }

    function z28(A, B) {
        A = kwB(A);
        var Q = SwB(B),
            Z = Q + 1,
            D = A.length,
            G = 0;
        if (A[G++] !== ywB) throw new Error('Could not find expected "seq"');
        var F = A[G++];
        if (F === (vx1 | 1)) F = A[G++];
        if (D - G < F) throw new Error('"seq" specified length of "' + F + '", only "' + (D - G) + '" remaining');
        if (A[G++] !== bx1) throw new Error('Could not find expected "int" for "r"');
        var I = A[G++];
        if (D - G - 2 < I) throw new Error('"r" specified length of "' + I + '", only "' + (D - G - 2) + '" available');
        if (Z < I) throw new Error('"r" specified length of "' + I + '", max of "' + Z + '" is acceptable');
        var Y = G;
        if (G += I, A[G++] !== bx1) throw new Error('Could not find expected "int" for "s"');
        var W = A[G++];
        if (D - G !== W) throw new Error('"s" specified length of "' + W + '", expected "' + (D - G) + '"');
        if (Z < W) throw new Error('"s" specified length of "' + W + '", max of "' + Z + '" is acceptable');
        var J = G;
        if (G += W, G !== D) throw new Error('Expected to consume entire buffer, but "' + (D - G) + '" bytes remain');
        var X = Q - I,
            V = Q - W,
            K = xx1.allocUnsafe(X + I + V + W);
        for (G = 0; G < X; ++G) K[G] = 0;
        A.copy(K, G, Y + Math.max(-X, 0), Y + I), G = Q;
        for (var C = G; G < C + V; ++G) K[G] = 0;
        return A.copy(K, G, J + Math.max(-V, 0), J + W), K = K.toString("base64"), K = H28(K), K
    }

    function PwB(A, B, Q) {
        var Z = 0;
        while (B + Z < Q && A[B + Z] === 0) ++Z;
        var D = A[B + Z] >= vx1;
        if (D) --Z;
        return Z
    }

    function E28(A, B) {
        A = kwB(A);
        var Q = SwB(B),
            Z = A.length;
        if (Z !== Q * 2) throw new TypeError('"' + B + '" signatures must be "' + Q * 2 + '" bytes, saw "' + Z + '"');
        var D = PwB(A, 0, Q),
            G = PwB(A, Q, A.length),
            F = Q - D,
            I = Q - G,
            Y = 2 + F + 1 + 1 + I,
            W = Y < vx1,
            J = xx1.allocUnsafe((W ? 2 : 3) + Y),
            X = 0;
        if (J[X++] = ywB, W) J[X++] = Y;
        else J[X++] = vx1 | 1, J[X++] = Y & 255;
        if (J[X++] = bx1, J[X++] = F, D < 0) J[X++] = 0, X += A.copy(J, X, 0, Q);
        else X += A.copy(J, X, D, Q);
        if (J[X++] = bx1, J[X++] = I, G < 0) J[X++] = 0, A.copy(J, X, Q);
        else A.copy(J, X, Q + G);
        return J
    }
    _wB.exports = {
        derToJose: z28,
        joseToDer: E28
    }
});