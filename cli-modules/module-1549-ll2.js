var ll2 = E((cl2) => {
    var gT1 = cl2;
    gT1.length = function A(B) {
        var Q = B.length;
        if (!Q) return 0;
        var Z = 0;
        while (--Q % 4 > 1 && B.charAt(Q) === "=") ++Z;
        return Math.ceil(B.length * 3) / 4 - Z
    };
    var Kt = new Array(64),
        dl2 = new Array(123);
    for ($E = 0; $E < 64;) dl2[Kt[$E] = $E < 26 ? $E + 65 : $E < 52 ? $E + 71 : $E < 62 ? $E - 4 : $E - 59 | 43] = $E++;
    var $E;
    gT1.encode = function A(B, Q, Z) {
        var D = null,
            G = [],
            F = 0,
            I = 0,
            Y;
        while (Q < Z) {
            var W = B[Q++];
            switch (I) {
                case 0:
                    G[F++] = Kt[W >> 2], Y = (W & 3) << 4, I = 1;
                    break;
                case 1:
                    G[F++] = Kt[Y | W >> 4], Y = (W & 15) << 2, I = 2;
                    break;
                case 2:
                    G[F++] = Kt[Y | W >> 6], G[F++] = Kt[W & 63], I = 0;
                    break
            }
            if (F > 8191)(D || (D = [])).push(String.fromCharCode.apply(String, G)), F = 0
        }
        if (I) {
            if (G[F++] = Kt[Y], G[F++] = 61, I === 1) G[F++] = 61
        }
        if (D) {
            if (F) D.push(String.fromCharCode.apply(String, G.slice(0, F)));
            return D.join("")
        }
        return String.fromCharCode.apply(String, G.slice(0, F))
    };
    var ml2 = "invalid encoding";
    gT1.decode = function A(B, Q, Z) {
        var D = Z,
            G = 0,
            F;
        for (var I = 0; I < B.length;) {
            var Y = B.charCodeAt(I++);
            if (Y === 61 && G > 1) break;
            if ((Y = dl2[Y]) === void 0) throw Error(ml2);
            switch (G) {
                case 0:
                    F = Y, G = 1;
                    break;
                case 1:
                    Q[Z++] = F << 2 | (Y & 48) >> 4, F = Y, G = 2;
                    break;
                case 2:
                    Q[Z++] = (F & 15) << 4 | (Y & 60) >> 2, F = Y, G = 3;
                    break;
                case 3:
                    Q[Z++] = (F & 3) << 6 | Y, G = 0;
                    break
            }
        }
        if (G === 1) throw Error(ml2);
        return Z - D
    };
    gT1.test = function A(B) {
        return /^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(B)
    }
});