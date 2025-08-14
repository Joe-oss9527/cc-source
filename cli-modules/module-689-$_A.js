var $_A = E((l85, w_A) => {
    var K_A = V_A();
    w_A.exports = IhQ;
    var C_A = "\x00SLASH" + Math.random() + "\x00",
        H_A = "\x00OPEN" + Math.random() + "\x00",
        E20 = "\x00CLOSE" + Math.random() + "\x00",
        z_A = "\x00COMMA" + Math.random() + "\x00",
        E_A = "\x00PERIOD" + Math.random() + "\x00";

    function z20(A) {
        return parseInt(A, 10) == A ? parseInt(A, 10) : A.charCodeAt(0)
    }

    function GhQ(A) {
        return A.split("\\\\").join(C_A).split("\\{").join(H_A).split("\\}").join(E20).split("\\,").join(z_A).split("\\.").join(E_A)
    }

    function FhQ(A) {
        return A.split(C_A).join("\\").split(H_A).join("{").split(E20).join("}").split(z_A).join(",").split(E_A).join(".")
    }

    function U_A(A) {
        if (!A) return [""];
        var B = [],
            Q = K_A("{", "}", A);
        if (!Q) return A.split(",");
        var {
            pre: Z,
            body: D,
            post: G
        } = Q, F = Z.split(",");
        F[F.length - 1] += "{" + D + "}";
        var I = U_A(G);
        if (G.length) F[F.length - 1] += I.shift(), F.push.apply(F, I);
        return B.push.apply(B, F), B
    }

    function IhQ(A) {
        if (!A) return [];
        if (A.substr(0, 2) === "{}") A = "\\{\\}" + A.substr(2);
        return b41(GhQ(A), !0).map(FhQ)
    }

    function YhQ(A) {
        return "{" + A + "}"
    }

    function WhQ(A) {
        return /^-?0\d/.test(A)
    }

    function JhQ(A, B) {
        return A <= B
    }

    function XhQ(A, B) {
        return A >= B
    }

    function b41(A, B) {
        var Q = [],
            Z = K_A("{", "}", A);
        if (!Z) return [A];
        var D = Z.pre,
            G = Z.post.length ? b41(Z.post, !1) : [""];
        if (/\$$/.test(Z.pre))
            for (var F = 0; F < G.length; F++) {
                var I = D + "{" + Z.body + "}" + G[F];
                Q.push(I)
            } else {
                var Y = /^-?\d+\.\.-?\d+(?:\.\.-?\d+)?$/.test(Z.body),
                    W = /^[a-zA-Z]\.\.[a-zA-Z](?:\.\.-?\d+)?$/.test(Z.body),
                    J = Y || W,
                    X = Z.body.indexOf(",") >= 0;
                if (!J && !X) {
                    if (Z.post.match(/,.*\}/)) return A = Z.pre + "{" + Z.body + E20 + Z.post, b41(A);
                    return [A]
                }
                var V;
                if (J) V = Z.body.split(/\.\./);
                else if (V = U_A(Z.body), V.length === 1) {
                    if (V = b41(V[0], !1).map(YhQ), V.length === 1) return G.map(function(c) {
                        return Z.pre + V[0] + c
                    })
                }
                var K;
                if (J) {
                    var C = z20(V[0]),
                        H = z20(V[1]),
                        z = Math.max(V[0].length, V[1].length),
                        $ = V.length == 3 ? Math.abs(z20(V[2])) : 1,
                        L = JhQ,
                        N = H < C;
                    if (N) $ *= -1, L = XhQ;
                    var R = V.some(WhQ);
                    K = [];
                    for (var O = C; L(O, H); O += $) {
                        var P;
                        if (W) {
                            if (P = String.fromCharCode(O), P === "\\") P = ""
                        } else if (P = String(O), R) {
                            var j = z - P.length;
                            if (j > 0) {
                                var b = new Array(j + 1).join("0");
                                if (O < 0) P = "-" + b + P.slice(1);
                                else P = b + P
                            }
                        }
                        K.push(P)
                    }
                } else {
                    K = [];
                    for (var y = 0; y < V.length; y++) K.push.apply(K, b41(V[y], !1))
                }
                for (var y = 0; y < K.length; y++)
                    for (var F = 0; F < G.length; F++) {
                        var I = D + K[y] + G[F];
                        if (!B || J || I) Q.push(I)
                    }
            }
        return Q
    }
});