var pRA = E((A45, lRA) => {
    var {
        isUSVString: uRA,
        bufferToLowerCasedHeaderName: TOQ
    } = e4(), {
        utf8DecodeBytes: POQ
    } = tK(), {
        HTTP_TOKEN_CODEPOINTS: SOQ,
        isomorphicDecode: mRA
    } = qV(), {
        isFileLike: jOQ
    } = H00(), {
        makeEntry: yOQ
    } = gQ1(), sE1 = W1("node:assert"), {
        File: kOQ
    } = W1("node:buffer"), _OQ = globalThis.File ?? kOQ, xOQ = Buffer.from('form-data; name="'), dRA = Buffer.from("; filename"), vOQ = Buffer.from("--"), bOQ = Buffer.from(`--\r
`);

    function fOQ(A) {
        for (let B = 0; B < A.length; ++B)
            if ((A.charCodeAt(B) & -128) !== 0) return !1;
        return !0
    }

    function hOQ(A) {
        let B = A.length;
        if (B < 27 || B > 70) return !1;
        for (let Q = 0; Q < B; ++Q) {
            let Z = A.charCodeAt(Q);
            if (!(Z >= 48 && Z <= 57 || Z >= 65 && Z <= 90 || Z >= 97 && Z <= 122 || Z === 39 || Z === 45 || Z === 95)) return !1
        }
        return !0
    }

    function gOQ(A, B) {
        sE1(B !== "failure" && B.essence === "multipart/form-data");
        let Q = B.parameters.get("boundary");
        if (Q === void 0) return "failure";
        let Z = Buffer.from(`--${Q}`, "utf8"),
            D = [],
            G = {
                position: 0
            };
        while (A[G.position] === 13 && A[G.position + 1] === 10) G.position += 2;
        let F = A.length;
        while (A[F - 1] === 10 && A[F - 2] === 13) F -= 2;
        if (F !== A.length) A = A.subarray(0, F);
        while (!0) {
            if (A.subarray(G.position, G.position + Z.length).equals(Z)) G.position += Z.length;
            else return "failure";
            if (G.position === A.length - 2 && rE1(A, vOQ, G) || G.position === A.length - 4 && rE1(A, bOQ, G)) return D;
            if (A[G.position] !== 13 || A[G.position + 1] !== 10) return "failure";
            G.position += 2;
            let I = uOQ(A, G);
            if (I === "failure") return "failure";
            let {
                name: Y,
                filename: W,
                contentType: J,
                encoding: X
            } = I;
            G.position += 2;
            let V;
            {
                let C = A.indexOf(Z.subarray(2), G.position);
                if (C === -1) return "failure";
                if (V = A.subarray(G.position, C - 4), G.position += V.length, X === "base64") V = Buffer.from(V.toString(), "base64")
            }
            if (A[G.position] !== 13 || A[G.position + 1] !== 10) return "failure";
            else G.position += 2;
            let K;
            if (W !== null) {
                if (J ??= "text/plain", !fOQ(J)) J = "";
                K = new _OQ([V], W, {
                    type: J
                })
            } else K = POQ(Buffer.from(V));
            sE1(uRA(Y)), sE1(typeof K === "string" && uRA(K) || jOQ(K)), D.push(yOQ(Y, K, W))
        }
    }

    function uOQ(A, B) {
        let Q = null,
            Z = null,
            D = null,
            G = null;
        while (!0) {
            if (A[B.position] === 13 && A[B.position + 1] === 10) {
                if (Q === null) return "failure";
                return {
                    name: Q,
                    filename: Z,
                    contentType: D,
                    encoding: G
                }
            }
            let F = $n((I) => I !== 10 && I !== 13 && I !== 58, A, B);
            if (F = E00(F, !0, !0, (I) => I === 9 || I === 32), !SOQ.test(F.toString())) return "failure";
            if (A[B.position] !== 58) return "failure";
            switch (B.position++, $n((I) => I === 32 || I === 9, A, B), TOQ(F)) {
                case "content-disposition": {
                    if (Q = Z = null, !rE1(A, xOQ, B)) return "failure";
                    if (B.position += 17, Q = cRA(A, B), Q === null) return "failure";
                    if (rE1(A, dRA, B)) {
                        let I = B.position + dRA.length;
                        if (A[I] === 42) B.position += 1, I += 1;
                        if (A[I] !== 61 || A[I + 1] !== 34) return "failure";
                        if (B.position += 12, Z = cRA(A, B), Z === null) return "failure"
                    }
                    break
                }
                case "content-type": {
                    let I = $n((Y) => Y !== 10 && Y !== 13, A, B);
                    I = E00(I, !1, !0, (Y) => Y === 9 || Y === 32), D = mRA(I);
                    break
                }
                case "content-transfer-encoding": {
                    let I = $n((Y) => Y !== 10 && Y !== 13, A, B);
                    I = E00(I, !1, !0, (Y) => Y === 9 || Y === 32), G = mRA(I);
                    break
                }
                default:
                    $n((I) => I !== 10 && I !== 13, A, B)
            }
            if (A[B.position] !== 13 && A[B.position + 1] !== 10) return "failure";
            else B.position += 2
        }
    }

    function cRA(A, B) {
        sE1(A[B.position - 1] === 34);
        let Q = $n((Z) => Z !== 10 && Z !== 13 && Z !== 34, A, B);
        if (A[B.position] !== 34) return null;
        else B.position++;
        return Q = new TextDecoder().decode(Q).replace(/%0A/ig, `
`).replace(/%0D/ig, "\r").replace(/%22/g, '"'), Q
    }

    function $n(A, B, Q) {
        let Z = Q.position;
        while (Z < B.length && A(B[Z])) ++Z;
        return B.subarray(Q.position, Q.position = Z)
    }

    function E00(A, B, Q, Z) {
        let D = 0,
            G = A.length - 1;
        if (B)
            while (D < A.length && Z(A[D])) D++;
        if (Q)
            while (G > 0 && Z(A[G])) G--;
        return D === 0 && G === A.length - 1 ? A : A.subarray(D, G + 1)
    }

    function rE1(A, B, Q) {
        if (A.length < B.length) return !1;
        for (let Z = 0; Z < B.length; Z++)
            if (B[Z] !== A[Q.position + Z]) return !1;
        return !0
    }
    lRA.exports = {
        multipartFormDataParser: gOQ,
        validateBoundary: hOQ
    }
});