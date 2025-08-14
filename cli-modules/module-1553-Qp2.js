var Qp2 = E((Bp2) => {
    var VW0 = Bp2;
    VW0.length = function A(B) {
        var Q = 0,
            Z = 0;
        for (var D = 0; D < B.length; ++D)
            if (Z = B.charCodeAt(D), Z < 128) Q += 1;
            else if (Z < 2048) Q += 2;
        else if ((Z & 64512) === 55296 && (B.charCodeAt(D + 1) & 64512) === 56320) ++D, Q += 4;
        else Q += 3;
        return Q
    };
    VW0.read = function A(B, Q, Z) {
        var D = Z - Q;
        if (D < 1) return "";
        var G = null,
            F = [],
            I = 0,
            Y;
        while (Q < Z) {
            if (Y = B[Q++], Y < 128) F[I++] = Y;
            else if (Y > 191 && Y < 224) F[I++] = (Y & 31) << 6 | B[Q++] & 63;
            else if (Y > 239 && Y < 365) Y = ((Y & 7) << 18 | (B[Q++] & 63) << 12 | (B[Q++] & 63) << 6 | B[Q++] & 63) - 65536, F[I++] = 55296 + (Y >> 10), F[I++] = 56320 + (Y & 1023);
            else F[I++] = (Y & 15) << 12 | (B[Q++] & 63) << 6 | B[Q++] & 63;
            if (I > 8191)(G || (G = [])).push(String.fromCharCode.apply(String, F)), I = 0
        }
        if (G) {
            if (I) G.push(String.fromCharCode.apply(String, F.slice(0, I)));
            return G.join("")
        }
        return String.fromCharCode.apply(String, F.slice(0, I))
    };
    VW0.write = function A(B, Q, Z) {
        var D = Z,
            G, F;
        for (var I = 0; I < B.length; ++I)
            if (G = B.charCodeAt(I), G < 128) Q[Z++] = G;
            else if (G < 2048) Q[Z++] = G >> 6 | 192, Q[Z++] = G & 63 | 128;
        else if ((G & 64512) === 55296 && ((F = B.charCodeAt(I + 1)) & 64512) === 56320) G = 65536 + ((G & 1023) << 10) + (F & 1023), ++I, Q[Z++] = G >> 18 | 240, Q[Z++] = G >> 12 & 63 | 128, Q[Z++] = G >> 6 & 63 | 128, Q[Z++] = G & 63 | 128;
        else Q[Z++] = G >> 12 | 224, Q[Z++] = G >> 6 & 63 | 128, Q[Z++] = G & 63 | 128;
        return Z - D
    }
});