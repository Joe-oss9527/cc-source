var lzB = E((G93, czB) => {
    var tt6 = /^xn--/,
        et6 = /[^\0-\x7F]/,
        Ae6 = /[\x2E\u3002\uFF0E\uFF61]/g,
        Be6 = {
            overflow: "Overflow: input needs wider integers to process",
            "not-basic": "Illegal input >= 0x80 (not a basic code point)",
            "invalid-input": "Invalid input"
        },
        gM = Math.floor,
        NU0 = String.fromCharCode;

    function Bv(A) {
        throw new RangeError(Be6[A])
    }

    function Qe6(A, B) {
        let Q = [],
            Z = A.length;
        while (Z--) Q[Z] = B(A[Z]);
        return Q
    }

    function hzB(A, B) {
        let Q = A.split("@"),
            Z = "";
        if (Q.length > 1) Z = Q[0] + "@", A = Q[1];
        A = A.replace(Ae6, ".");
        let D = A.split("."),
            G = Qe6(D, B).join(".");
        return Z + G
    }

    function gzB(A) {
        let B = [],
            Q = 0,
            Z = A.length;
        while (Q < Z) {
            let D = A.charCodeAt(Q++);
            if (D >= 55296 && D <= 56319 && Q < Z) {
                let G = A.charCodeAt(Q++);
                if ((G & 64512) == 56320) B.push(((D & 1023) << 10) + (G & 1023) + 65536);
                else B.push(D), Q--
            } else B.push(D)
        }
        return B
    }
    var Ze6 = (A) => String.fromCodePoint(...A),
        De6 = function(A) {
            if (A >= 48 && A < 58) return 26 + (A - 48);
            if (A >= 65 && A < 91) return A - 65;
            if (A >= 97 && A < 123) return A - 97;
            return 36
        },
        fzB = function(A, B) {
            return A + 22 + 75 * (A < 26) - ((B != 0) << 5)
        },
        uzB = function(A, B, Q) {
            let Z = 0;
            A = Q ? gM(A / 700) : A >> 1, A += gM(A / B);
            for (; A > 455; Z += 36) A = gM(A / 35);
            return gM(Z + 36 * A / (A + 38))
        },
        mzB = function(A) {
            let B = [],
                Q = A.length,
                Z = 0,
                D = 128,
                G = 72,
                F = A.lastIndexOf("-");
            if (F < 0) F = 0;
            for (let I = 0; I < F; ++I) {
                if (A.charCodeAt(I) >= 128) Bv("not-basic");
                B.push(A.charCodeAt(I))
            }
            for (let I = F > 0 ? F + 1 : 0; I < Q;) {
                let Y = Z;
                for (let J = 1, X = 36;; X += 36) {
                    if (I >= Q) Bv("invalid-input");
                    let V = De6(A.charCodeAt(I++));
                    if (V >= 36) Bv("invalid-input");
                    if (V > gM((2147483647 - Z) / J)) Bv("overflow");
                    Z += V * J;
                    let K = X <= G ? 1 : X >= G + 26 ? 26 : X - G;
                    if (V < K) break;
                    let C = 36 - K;
                    if (J > gM(2147483647 / C)) Bv("overflow");
                    J *= C
                }
                let W = B.length + 1;
                if (G = uzB(Z - Y, W, Y == 0), gM(Z / W) > 2147483647 - D) Bv("overflow");
                D += gM(Z / W), Z %= W, B.splice(Z++, 0, D)
            }
            return String.fromCodePoint(...B)
        },
        dzB = function(A) {
            let B = [];
            A = gzB(A);
            let Q = A.length,
                Z = 128,
                D = 0,
                G = 72;
            for (let Y of A)
                if (Y < 128) B.push(NU0(Y));
            let F = B.length,
                I = F;
            if (F) B.push("-");
            while (I < Q) {
                let Y = 2147483647;
                for (let J of A)
                    if (J >= Z && J < Y) Y = J;
                let W = I + 1;
                if (Y - Z > gM((2147483647 - D) / W)) Bv("overflow");
                D += (Y - Z) * W, Z = Y;
                for (let J of A) {
                    if (J < Z && ++D > 2147483647) Bv("overflow");
                    if (J === Z) {
                        let X = D;
                        for (let V = 36;; V += 36) {
                            let K = V <= G ? 1 : V >= G + 26 ? 26 : V - G;
                            if (X < K) break;
                            let C = X - K,
                                H = 36 - K;
                            B.push(NU0(fzB(K + C % H, 0))), X = gM(C / H)
                        }
                        B.push(NU0(fzB(X, 0))), G = uzB(D, W, I === F), D = 0, ++I
                    }
                }++D, ++Z
            }
            return B.join("")
        },
        Ge6 = function(A) {
            return hzB(A, function(B) {
                return tt6.test(B) ? mzB(B.slice(4).toLowerCase()) : B
            })
        },
        Fe6 = function(A) {
            return hzB(A, function(B) {
                return et6.test(B) ? "xn--" + dzB(B) : B
            })
        },
        Ie6 = {
            version: "2.3.1",
            ucs2: {
                decode: gzB,
                encode: Ze6
            },
            decode: mzB,
            encode: dzB,
            toASCII: Fe6,
            toUnicode: Ge6
        };
    czB.exports = Ie6
});