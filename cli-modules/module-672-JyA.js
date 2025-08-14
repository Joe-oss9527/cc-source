var JyA = E((B65, WyA) => {
    var {
        maxNameValuePairSize: HxQ,
        maxAttributeValueSize: zxQ
    } = ZyA(), {
        isCTLExcludingHtab: ExQ
    } = oA0(), {
        collectASequenceOfCodePointsFast: eU1
    } = qV(), UxQ = W1("node:assert");

    function wxQ(A) {
        if (ExQ(A)) return null;
        let B = "",
            Q = "",
            Z = "",
            D = "";
        if (A.includes(";")) {
            let G = {
                position: 0
            };
            B = eU1(";", A, G), Q = A.slice(G.position)
        } else B = A;
        if (!B.includes("=")) D = B;
        else {
            let G = {
                position: 0
            };
            Z = eU1("=", B, G), D = B.slice(G.position + 1)
        }
        if (Z = Z.trim(), D = D.trim(), Z.length + D.length > HxQ) return null;
        return {
            name: Z,
            value: D,
            ...nn(Q)
        }
    }

    function nn(A, B = {}) {
        if (A.length === 0) return B;
        UxQ(A[0] === ";"), A = A.slice(1);
        let Q = "";
        if (A.includes(";")) Q = eU1(";", A, {
            position: 0
        }), A = A.slice(Q.length);
        else Q = A, A = "";
        let Z = "",
            D = "";
        if (Q.includes("=")) {
            let F = {
                position: 0
            };
            Z = eU1("=", Q, F), D = Q.slice(F.position + 1)
        } else Z = Q;
        if (Z = Z.trim(), D = D.trim(), D.length > zxQ) return nn(A, B);
        let G = Z.toLowerCase();
        if (G === "expires") {
            let F = new Date(D);
            B.expires = F
        } else if (G === "max-age") {
            let F = D.charCodeAt(0);
            if ((F < 48 || F > 57) && D[0] !== "-") return nn(A, B);
            if (!/^\d+$/.test(D)) return nn(A, B);
            let I = Number(D);
            B.maxAge = I
        } else if (G === "domain") {
            let F = D;
            if (F[0] === ".") F = F.slice(1);
            F = F.toLowerCase(), B.domain = F
        } else if (G === "path") {
            let F = "";
            if (D.length === 0 || D[0] !== "/") F = "/";
            else F = D;
            B.path = F
        } else if (G === "secure") B.secure = !0;
        else if (G === "httponly") B.httpOnly = !0;
        else if (G === "samesite") {
            let F = "Default",
                I = D.toLowerCase();
            if (I.includes("none")) F = "None";
            if (I.includes("strict")) F = "Strict";
            if (I.includes("lax")) F = "Lax";
            B.sameSite = F
        } else B.unparsed ??= [], B.unparsed.push(`${Z}=${D}`);
        return nn(A, B)
    }
    WyA.exports = {
        parseSetCookie: wxQ,
        parseUnparsedAttributes: nn
    }
});