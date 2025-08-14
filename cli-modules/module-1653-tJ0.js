var tJ0 = E((hm5, pr2) => {
    pr2.exports = lr2;
    var oJ0 = /[\s{}=;:[\],'"()<>]/g,
        dC6 = /(?:"([^"\\]*(?:\\.[^"\\]*)*)")/g,
        cC6 = /(?:'([^'\\]*(?:\\.[^'\\]*)*)')/g,
        lC6 = /^ *[*/]+ */,
        pC6 = /^\s*\*?\/*/,
        iC6 = /\n/g,
        nC6 = /\s/,
        aC6 = /\\(.?)/g,
        sC6 = {
            "0": "\x00",
            r: "\r",
            n: `
`,
            t: "\t"
        };

    function cr2(A) {
        return A.replace(aC6, function(B, Q) {
            switch (Q) {
                case "\\":
                case "":
                    return Q;
                default:
                    return sC6[Q] || ""
            }
        })
    }
    lr2.unescape = cr2;

    function lr2(A, B) {
        A = A.toString();
        var Q = 0,
            Z = A.length,
            D = 1,
            G = 0,
            F = {},
            I = [],
            Y = null;

        function W(R) {
            return Error("illegal " + R + " (line " + D + ")")
        }

        function J() {
            var R = Y === "'" ? cC6 : dC6;
            R.lastIndex = Q - 1;
            var O = R.exec(A);
            if (!O) throw W("string");
            return Q = R.lastIndex, z(Y), Y = null, cr2(O[1])
        }

        function X(R) {
            return A.charAt(R)
        }

        function V(R, O, P) {
            var j = {
                    type: A.charAt(R++),
                    lineEmpty: !1,
                    leading: P
                },
                b;
            if (B) b = 2;
            else b = 3;
            var y = R - b,
                c;
            do
                if (--y < 0 || (c = A.charAt(y)) === `
`) {
                    j.lineEmpty = !0;
                    break
                } while (c === " " || c === "\t");
            var h = A.substring(R, O).split(iC6);
            for (var a = 0; a < h.length; ++a) h[a] = h[a].replace(B ? pC6 : lC6, "").trim();
            j.text = h.join(`
`).trim(), F[D] = j, G = D
        }

        function K(R) {
            var O = C(R),
                P = A.substring(R, O),
                j = /^\s*\/\//.test(P);
            return j
        }

        function C(R) {
            var O = R;
            while (O < Z && X(O) !== `
`) O++;
            return O
        }

        function H() {
            if (I.length > 0) return I.shift();
            if (Y) return J();
            var R, O, P, j, b, y = Q === 0;
            do {
                if (Q === Z) return null;
                R = !1;
                while (nC6.test(P = X(Q))) {
                    if (P === `
`) y = !0, ++D;
                    if (++Q === Z) return null
                }
                if (X(Q) === "/") {
                    if (++Q === Z) throw W("comment");
                    if (X(Q) === "/")
                        if (!B) {
                            b = X(j = Q + 1) === "/";
                            while (X(++Q) !== `
`)
                                if (Q === Z) return null;
                            if (++Q, b) V(j, Q - 1, y), y = !0;
                            ++D, R = !0
                        } else {
                            if (j = Q, b = !1, K(Q - 1)) {
                                b = !0;
                                do {
                                    if (Q = C(Q), Q === Z) break;
                                    if (Q++, !y) break
                                } while (K(Q))
                            } else Q = Math.min(Z, C(Q) + 1);
                            if (b) V(j, Q, y), y = !0;
                            D++, R = !0
                        }
                    else if ((P = X(Q)) === "*") {
                        j = Q + 1, b = B || X(j) === "*";
                        do {
                            if (P === `
`) ++D;
                            if (++Q === Z) throw W("comment");
                            O = P, P = X(Q)
                        } while (O !== "*" || P !== "/");
                        if (++Q, b) V(j, Q - 2, y), y = !0;
                        R = !0
                    } else return "/"
                }
            } while (R);
            var c = Q;
            oJ0.lastIndex = 0;
            var h = oJ0.test(X(c++));
            if (!h)
                while (c < Z && !oJ0.test(X(c))) ++c;
            var a = A.substring(Q, Q = c);
            if (a === '"' || a === "'") Y = a;
            return a
        }

        function z(R) {
            I.push(R)
        }

        function $() {
            if (!I.length) {
                var R = H();
                if (R === null) return null;
                z(R)
            }
            return I[0]
        }

        function L(R, O) {
            var P = $(),
                j = P === R;
            if (j) return H(), !0;
            if (!O) throw W("token '" + P + "', '" + R + "' expected");
            return !1
        }

        function N(R) {
            var O = null,
                P;
            if (R === void 0) {
                if (P = F[D - 1], delete F[D - 1], P && (B || P.type === "*" || P.lineEmpty)) O = P.leading ? P.text : null
            } else {
                if (G < R) $();
                if (P = F[R], delete F[R], P && !P.lineEmpty && (B || P.type === "/")) O = P.leading ? null : P.text
            }
            return O
        }
        return Object.defineProperty({
            next: H,
            peek: $,
            push: z,
            skip: L,
            cmnt: N
        }, "line", {
            get: function() {
                return D
            }
        })
    }
});