var VK0 = E((fM6) => {
    fM6.byteLength = yM6;
    fM6.toByteArray = _M6;
    fM6.fromByteArray = bM6;
    var wM = [],
        jE = [],
        jM6 = typeof Uint8Array !== "undefined" ? Uint8Array : Array,
        JK0 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
    for (Rx = 0, XK0 = JK0.length; Rx < XK0; ++Rx) wM[Rx] = JK0[Rx], jE[JK0.charCodeAt(Rx)] = Rx;
    var Rx, XK0;
    jE[45] = 62;
    jE[95] = 63;

    function vBB(A) {
        var B = A.length;
        if (B % 4 > 0) throw new Error("Invalid string. Length must be a multiple of 4");
        var Q = A.indexOf("=");
        if (Q === -1) Q = B;
        var Z = Q === B ? 0 : 4 - Q % 4;
        return [Q, Z]
    }

    function yM6(A) {
        var B = vBB(A),
            Q = B[0],
            Z = B[1];
        return (Q + Z) * 3 / 4 - Z
    }

    function kM6(A, B, Q) {
        return (B + Q) * 3 / 4 - Q
    }

    function _M6(A) {
        var B, Q = vBB(A),
            Z = Q[0],
            D = Q[1],
            G = new jM6(kM6(A, Z, D)),
            F = 0,
            I = D > 0 ? Z - 4 : Z,
            Y;
        for (Y = 0; Y < I; Y += 4) B = jE[A.charCodeAt(Y)] << 18 | jE[A.charCodeAt(Y + 1)] << 12 | jE[A.charCodeAt(Y + 2)] << 6 | jE[A.charCodeAt(Y + 3)], G[F++] = B >> 16 & 255, G[F++] = B >> 8 & 255, G[F++] = B & 255;
        if (D === 2) B = jE[A.charCodeAt(Y)] << 2 | jE[A.charCodeAt(Y + 1)] >> 4, G[F++] = B & 255;
        if (D === 1) B = jE[A.charCodeAt(Y)] << 10 | jE[A.charCodeAt(Y + 1)] << 4 | jE[A.charCodeAt(Y + 2)] >> 2, G[F++] = B >> 8 & 255, G[F++] = B & 255;
        return G
    }

    function xM6(A) {
        return wM[A >> 18 & 63] + wM[A >> 12 & 63] + wM[A >> 6 & 63] + wM[A & 63]
    }

    function vM6(A, B, Q) {
        var Z, D = [];
        for (var G = B; G < Q; G += 3) Z = (A[G] << 16 & 16711680) + (A[G + 1] << 8 & 65280) + (A[G + 2] & 255), D.push(xM6(Z));
        return D.join("")
    }

    function bM6(A) {
        var B, Q = A.length,
            Z = Q % 3,
            D = [],
            G = 16383;
        for (var F = 0, I = Q - Z; F < I; F += G) D.push(vM6(A, F, F + G > I ? I : F + G));
        if (Z === 1) B = A[Q - 1], D.push(wM[B >> 2] + wM[B << 4 & 63] + "==");
        else if (Z === 2) B = (A[Q - 2] << 8) + A[Q - 1], D.push(wM[B >> 10] + wM[B >> 4 & 63] + wM[B << 2 & 63] + "=");
        return D.join("")
    }
});