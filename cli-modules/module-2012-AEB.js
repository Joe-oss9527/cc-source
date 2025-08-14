var AEB = E((Y93, ezB) => {
    var MU0 = lzB(),
        mE = izB(),
        rzB = nzB(),
        {
            STATUS_MAPPING: Qv
        } = szB();

    function LU0(A) {
        return /[^\x00-\x7F]/u.test(A)
    }

    function ozB(A) {
        let B = 0,
            Q = rzB.length - 1;
        while (B <= Q) {
            let Z = Math.floor((B + Q) / 2),
                D = rzB[Z],
                G = Array.isArray(D[0]) ? D[0][0] : D[0],
                F = Array.isArray(D[0]) ? D[0][1] : D[0];
            if (G <= A && F >= A) return D.slice(1);
            else if (G > A) Q = Z - 1;
            else B = Z + 1
        }
        return null
    }

    function Le6(A, {
        transitionalProcessing: B
    }) {
        let Q = "";
        for (let Z of A) {
            let [D, G] = ozB(Z.codePointAt(0));
            switch (D) {
                case Qv.disallowed:
                    Q += Z;
                    break;
                case Qv.ignored:
                    break;
                case Qv.mapped:
                    if (B && Z === "ẞ") Q += "ss";
                    else Q += G;
                    break;
                case Qv.deviation:
                    if (B) Q += G;
                    else Q += Z;
                    break;
                case Qv.valid:
                    Q += Z;
                    break
            }
        }
        return Q
    }

    function Me6(A, {
        checkHyphens: B,
        checkBidi: Q,
        checkJoiners: Z,
        transitionalProcessing: D,
        useSTD3ASCIIRules: G,
        isBidi: F
    }) {
        if (A.length === 0) return !0;
        if (A.normalize("NFC") !== A) return !1;
        let I = Array.from(A);
        if (B) {
            if (I[2] === "-" && I[3] === "-" || (A.startsWith("-") || A.endsWith("-"))) return !1
        }
        if (!B) {
            if (A.startsWith("xn--")) return !1
        }
        if (A.includes(".")) return !1;
        if (mE.combiningMarks.test(I[0])) return !1;
        for (let Y of I) {
            let W = Y.codePointAt(0),
                [J] = ozB(W);
            if (D) {
                if (J !== Qv.valid) return !1
            } else if (J !== Qv.valid && J !== Qv.deviation) return !1;
            if (G && W <= 127) {
                if (!/^(?:[a-z]|[0-9]|-)$/u.test(Y)) return !1
            }
        }
        if (Z) {
            let Y = 0;
            for (let [W, J] of I.entries())
                if (J === "‌" || J === "‍") {
                    if (W > 0) {
                        if (mE.combiningClassVirama.test(I[W - 1])) continue;
                        if (J === "‌") {
                            let X = I.indexOf("‌", W + 1),
                                V = X < 0 ? I.slice(Y) : I.slice(Y, X);
                            if (mE.validZWNJ.test(V.join(""))) {
                                Y = W + 1;
                                continue
                            }
                        }
                    }
                    return !1
                }
        }
        if (Q && F) {
            let Y;
            if (mE.bidiS1LTR.test(I[0])) Y = !1;
            else if (mE.bidiS1RTL.test(I[0])) Y = !0;
            else return !1;
            if (Y) {
                if (!mE.bidiS2.test(A) || !mE.bidiS3.test(A) || mE.bidiS4EN.test(A) && mE.bidiS4AN.test(A)) return !1
            } else if (!mE.bidiS5.test(A) || !mE.bidiS6.test(A)) return !1
        }
        return !0
    }

    function Re6(A) {
        let B = A.map((Q) => {
            if (Q.startsWith("xn--")) try {
                return MU0.decode(Q.substring(4))
            } catch {
                return ""
            }
            return Q
        }).join(".");
        return mE.bidiDomain.test(B)
    }

    function tzB(A, B) {
        let Q = Le6(A, B);
        Q = Q.normalize("NFC");
        let Z = Q.split("."),
            D = Re6(Z),
            G = !1;
        for (let [F, I] of Z.entries()) {
            let Y = I,
                W = B.transitionalProcessing;
            if (Y.startsWith("xn--")) {
                if (LU0(Y)) {
                    G = !0;
                    continue
                }
                try {
                    Y = MU0.decode(Y.substring(4))
                } catch {
                    if (!B.ignoreInvalidPunycode) {
                        G = !0;
                        continue
                    }
                }
                if (Z[F] = Y, Y === "" || !LU0(Y)) G = !0;
                W = !1
            }
            if (G) continue;
            if (!Me6(Y, {
                    ...B,
                    transitionalProcessing: W,
                    isBidi: D
                })) G = !0
        }
        return {
            string: Z.join("."),
            error: G
        }
    }

    function Oe6(A, {
        checkHyphens: B = !1,
        checkBidi: Q = !1,
        checkJoiners: Z = !1,
        useSTD3ASCIIRules: D = !1,
        verifyDNSLength: G = !1,
        transitionalProcessing: F = !1,
        ignoreInvalidPunycode: I = !1
    } = {}) {
        let Y = tzB(A, {
                checkHyphens: B,
                checkBidi: Q,
                checkJoiners: Z,
                useSTD3ASCIIRules: D,
                transitionalProcessing: F,
                ignoreInvalidPunycode: I
            }),
            W = Y.string.split(".");
        if (W = W.map((J) => {
                if (LU0(J)) try {
                    return `xn--${MU0.encode(J)}`
                } catch {
                    Y.error = !0
                }
                return J
            }), G) {
            let J = W.join(".").length;
            if (J > 253 || J === 0) Y.error = !0;
            for (let X = 0; X < W.length; ++X)
                if (W[X].length > 63 || W[X].length === 0) {
                    Y.error = !0;
                    break
                }
        }
        if (Y.error) return null;
        return W.join(".")
    }

    function Te6(A, {
        checkHyphens: B = !1,
        checkBidi: Q = !1,
        checkJoiners: Z = !1,
        useSTD3ASCIIRules: D = !1,
        transitionalProcessing: G = !1,
        ignoreInvalidPunycode: F = !1
    } = {}) {
        let I = tzB(A, {
            checkHyphens: B,
            checkBidi: Q,
            checkJoiners: Z,
            useSTD3ASCIIRules: D,
            transitionalProcessing: G,
            ignoreInvalidPunycode: F
        });
        return {
            domain: I.string,
            error: I.error
        }
    }
    ezB.exports = {
        toASCII: Oe6,
        toUnicode: Te6
    }
});