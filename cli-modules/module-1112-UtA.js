var UtA = E((sJ5, EtA) => {
    var ztA = "(?:" + ["\\|\\|", "\\&\\&", ";;", "\\|\\&", "\\<\\(", "\\<\\<\\<", ">>", ">\\&", "<\\&", "[&;()|<>]"].join("|") + ")",
        VtA = new RegExp("^" + ztA + "$"),
        KtA = "|&;()<> \\t",
        j74 = '"((\\\\"|[^"])*?)"',
        y74 = "'((\\\\'|[^'])*?)'",
        k74 = /^#$/,
        CtA = "'",
        HtA = '"',
        gQ0 = "$",
        qg = "",
        _74 = 4294967296;
    for (l$1 = 0; l$1 < 4; l$1++) qg += (_74 * Math.random()).toString(16);
    var l$1, x74 = new RegExp("^" + qg);

    function v74(A, B) {
        var Q = B.lastIndex,
            Z = [],
            D;
        while (D = B.exec(A))
            if (Z.push(D), B.lastIndex === D.index) B.lastIndex += 1;
        return B.lastIndex = Q, Z
    }

    function b74(A, B, Q) {
        var Z = typeof A === "function" ? A(Q) : A[Q];
        if (typeof Z === "undefined" && Q != "") Z = "";
        else if (typeof Z === "undefined") Z = "$";
        if (typeof Z === "object") return B + qg + JSON.stringify(Z) + qg;
        return B + Z
    }

    function f74(A, B, Q) {
        if (!Q) Q = {};
        var Z = Q.escape || "\\",
            D = "(\\" + Z + `['"` + KtA + `]|[^\\s'"` + KtA + "])+",
            G = new RegExp(["(" + ztA + ")", "(" + D + "|" + j74 + "|" + y74 + ")+"].join("|"), "g"),
            F = v74(A, G);
        if (F.length === 0) return [];
        if (!B) B = {};
        var I = !1;
        return F.map(function(Y) {
            var W = Y[0];
            if (!W || I) return;
            if (VtA.test(W)) return {
                op: W
            };
            var J = !1,
                X = !1,
                V = "",
                K = !1,
                C;

            function H() {
                C += 1;
                var L, N, R = W.charAt(C);
                if (R === "{") {
                    if (C += 1, W.charAt(C) === "}") throw new Error("Bad substitution: " + W.slice(C - 2, C + 1));
                    if (L = W.indexOf("}", C), L < 0) throw new Error("Bad substitution: " + W.slice(C));
                    N = W.slice(C, L), C = L
                } else if (/[*@#?$!_-]/.test(R)) N = R, C += 1;
                else {
                    var O = W.slice(C);
                    if (L = O.match(/[^\w\d_]/), !L) N = O, C = W.length;
                    else N = O.slice(0, L.index), C += L.index - 1
                }
                return b74(B, "", N)
            }
            for (C = 0; C < W.length; C++) {
                var z = W.charAt(C);
                if (K = K || !J && (z === "*" || z === "?"), X) V += z, X = !1;
                else if (J)
                    if (z === J) J = !1;
                    else if (J == CtA) V += z;
                else if (z === Z)
                    if (C += 1, z = W.charAt(C), z === HtA || z === Z || z === gQ0) V += z;
                    else V += Z + z;
                else if (z === gQ0) V += H();
                else V += z;
                else if (z === HtA || z === CtA) J = z;
                else if (VtA.test(z)) return {
                    op: W
                };
                else if (k74.test(z)) {
                    I = !0;
                    var $ = {
                        comment: A.slice(Y.index + C + 1)
                    };
                    if (V.length) return [V, $];
                    return [$]
                } else if (z === Z) X = !0;
                else if (z === gQ0) V += H();
                else V += z
            }
            if (K) return {
                op: "glob",
                pattern: V
            };
            return V
        }).reduce(function(Y, W) {
            return typeof W === "undefined" ? Y : Y.concat(W)
        }, [])
    }
    EtA.exports = function A(B, Q, Z) {
        var D = f74(B, Q, Z);
        if (typeof Q !== "function") return D;
        return D.reduce(function(G, F) {
            if (typeof F === "object") return G.concat(F);
            var I = F.split(RegExp("(" + qg + ".*?" + qg + ")", "g"));
            if (I.length === 1) return G.concat(I[0]);
            return G.concat(I.filter(Boolean).map(function(Y) {
                if (x74.test(Y)) return JSON.parse(Y.split(qg)[1]);
                return Y
            }))
        }, [])
    }
});