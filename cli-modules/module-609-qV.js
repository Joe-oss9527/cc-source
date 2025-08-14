var qV = E((aQ5, CRA) => {
    var cE1 = W1("node:assert"),
        FRQ = new TextEncoder,
        vQ1 = /^[!#$%&'*+\-.^_|~A-Za-z0-9]+$/,
        IRQ = /[\u000A\u000D\u0009\u0020]/,
        YRQ = /[\u0009\u000A\u000C\u000D\u0020]/g,
        WRQ = /^[\u0009\u0020-\u007E\u0080-\u00FF]+$/;

    function JRQ(A) {
        cE1(A.protocol === "data:");
        let B = JRA(A, !0);
        B = B.slice(5);
        let Q = {
                position: 0
            },
            Z = En(",", B, Q),
            D = Z.length;
        if (Z = zRQ(Z, !0, !0), Q.position >= B.length) return "failure";
        Q.position++;
        let G = B.slice(D + 1),
            F = XRA(G);
        if (/;(\u0020){0,}base64$/i.test(Z)) {
            let Y = KRA(F);
            if (F = VRQ(Y), F === "failure") return "failure";
            Z = Z.slice(0, -6), Z = Z.replace(/(\u0020)+$/, ""), Z = Z.slice(0, -1)
        }
        if (Z.startsWith(";")) Z = "text/plain" + Z;
        let I = X00(Z);
        if (I === "failure") I = X00("text/plain;charset=US-ASCII");
        return {
            mimeType: I,
            body: F
        }
    }

    function JRA(A, B = !1) {
        if (!B) return A.href;
        let Q = A.href,
            Z = A.hash.length,
            D = Z === 0 ? Q : Q.substring(0, Q.length - Z);
        if (!Z && Q.endsWith("#")) return D.slice(0, -1);
        return D
    }

    function lE1(A, B, Q) {
        let Z = "";
        while (Q.position < B.length && A(B[Q.position])) Z += B[Q.position], Q.position++;
        return Z
    }

    function En(A, B, Q) {
        let Z = B.indexOf(A, Q.position),
            D = Q.position;
        if (Z === -1) return Q.position = B.length, B.slice(D);
        return Q.position = Z, B.slice(D, Q.position)
    }

    function XRA(A) {
        let B = FRQ.encode(A);
        return XRQ(B)
    }

    function YRA(A) {
        return A >= 48 && A <= 57 || A >= 65 && A <= 70 || A >= 97 && A <= 102
    }

    function WRA(A) {
        return A >= 48 && A <= 57 ? A - 48 : (A & 223) - 55
    }

    function XRQ(A) {
        let B = A.length,
            Q = new Uint8Array(B),
            Z = 0;
        for (let D = 0; D < B; ++D) {
            let G = A[D];
            if (G !== 37) Q[Z++] = G;
            else if (G === 37 && !(YRA(A[D + 1]) && YRA(A[D + 2]))) Q[Z++] = 37;
            else Q[Z++] = WRA(A[D + 1]) << 4 | WRA(A[D + 2]), D += 2
        }
        return B === Z ? Q : Q.subarray(0, Z)
    }

    function X00(A) {
        A = dE1(A, !0, !0);
        let B = {
                position: 0
            },
            Q = En("/", A, B);
        if (Q.length === 0 || !vQ1.test(Q)) return "failure";
        if (B.position > A.length) return "failure";
        B.position++;
        let Z = En(";", A, B);
        if (Z = dE1(Z, !1, !0), Z.length === 0 || !vQ1.test(Z)) return "failure";
        let D = Q.toLowerCase(),
            G = Z.toLowerCase(),
            F = {
                type: D,
                subtype: G,
                parameters: new Map,
                essence: `${D}/${G}`
            };
        while (B.position < A.length) {
            B.position++, lE1((W) => IRQ.test(W), A, B);
            let I = lE1((W) => W !== ";" && W !== "=", A, B);
            if (I = I.toLowerCase(), B.position < A.length) {
                if (A[B.position] === ";") continue;
                B.position++
            }
            if (B.position > A.length) break;
            let Y = null;
            if (A[B.position] === '"') Y = VRA(A, B, !0), En(";", A, B);
            else if (Y = En(";", A, B), Y = dE1(Y, !1, !0), Y.length === 0) continue;
            if (I.length !== 0 && vQ1.test(I) && (Y.length === 0 || WRQ.test(Y)) && !F.parameters.has(I)) F.parameters.set(I, Y)
        }
        return F
    }

    function VRQ(A) {
        A = A.replace(YRQ, "");
        let B = A.length;
        if (B % 4 === 0) {
            if (A.charCodeAt(B - 1) === 61) {
                if (--B, A.charCodeAt(B - 1) === 61) --B
            }
        }
        if (B % 4 === 1) return "failure";
        if (/[^+/0-9A-Za-z]/.test(A.length === B ? A : A.substring(0, B))) return "failure";
        let Q = Buffer.from(A, "base64");
        return new Uint8Array(Q.buffer, Q.byteOffset, Q.byteLength)
    }

    function VRA(A, B, Q) {
        let Z = B.position,
            D = "";
        cE1(A[B.position] === '"'), B.position++;
        while (!0) {
            if (D += lE1((F) => F !== '"' && F !== "\\", A, B), B.position >= A.length) break;
            let G = A[B.position];
            if (B.position++, G === "\\") {
                if (B.position >= A.length) {
                    D += "\\";
                    break
                }
                D += A[B.position], B.position++
            } else {
                cE1(G === '"');
                break
            }
        }
        if (Q) return D;
        return A.slice(Z, B.position)
    }

    function KRQ(A) {
        cE1(A !== "failure");
        let {
            parameters: B,
            essence: Q
        } = A, Z = Q;
        for (let [D, G] of B.entries()) {
            if (Z += ";", Z += D, Z += "=", !vQ1.test(G)) G = G.replace(/(\\|")/g, "\\$1"), G = '"' + G, G += '"';
            Z += G
        }
        return Z
    }

    function CRQ(A) {
        return A === 13 || A === 10 || A === 9 || A === 32
    }

    function dE1(A, B = !0, Q = !0) {
        return V00(A, B, Q, CRQ)
    }

    function HRQ(A) {
        return A === 13 || A === 10 || A === 9 || A === 12 || A === 32
    }

    function zRQ(A, B = !0, Q = !0) {
        return V00(A, B, Q, HRQ)
    }

    function V00(A, B, Q, Z) {
        let D = 0,
            G = A.length - 1;
        if (B)
            while (D < A.length && Z(A.charCodeAt(D))) D++;
        if (Q)
            while (G > 0 && Z(A.charCodeAt(G))) G--;
        return D === 0 && G === A.length - 1 ? A : A.slice(D, G + 1)
    }

    function KRA(A) {
        let B = A.length;
        if (65535 > B) return String.fromCharCode.apply(null, A);
        let Q = "",
            Z = 0,
            D = 65535;
        while (Z < B) {
            if (Z + D > B) D = B - Z;
            Q += String.fromCharCode.apply(null, A.subarray(Z, Z += D))
        }
        return Q
    }

    function ERQ(A) {
        switch (A.essence) {
            case "application/ecmascript":
            case "application/javascript":
            case "application/x-ecmascript":
            case "application/x-javascript":
            case "text/ecmascript":
            case "text/javascript":
            case "text/javascript1.0":
            case "text/javascript1.1":
            case "text/javascript1.2":
            case "text/javascript1.3":
            case "text/javascript1.4":
            case "text/javascript1.5":
            case "text/jscript":
            case "text/livescript":
            case "text/x-ecmascript":
            case "text/x-javascript":
                return "text/javascript";
            case "application/json":
            case "text/json":
                return "application/json";
            case "image/svg+xml":
                return "image/svg+xml";
            case "text/xml":
            case "application/xml":
                return "application/xml"
        }
        if (A.subtype.endsWith("+json")) return "application/json";
        if (A.subtype.endsWith("+xml")) return "application/xml";
        return ""
    }
    CRA.exports = {
        dataURLProcessor: JRQ,
        URLSerializer: JRA,
        collectASequenceOfCodePoints: lE1,
        collectASequenceOfCodePointsFast: En,
        stringPercentDecode: XRA,
        parseMIMEType: X00,
        collectAnHTTPQuotedString: VRA,
        serializeAMimeType: KRQ,
        removeChars: V00,
        removeHTTPWhitespace: dE1,
        minimizeSupportedMimeType: ERQ,
        HTTP_TOKEN_CODEPOINTS: vQ1,
        isomorphicDecode: KRA
    }
});