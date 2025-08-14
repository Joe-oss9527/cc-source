var Cx1 = E((X93, JEB) => {
    var {
        isASCIIHex: DEB
    } = OU0(), {
        utf8Encode: GEB
    } = Kx1();

    function p6(A) {
        return A.codePointAt(0)
    }

    function xe6(A) {
        let B = A.toString(16).toUpperCase();
        if (B.length === 1) B = `0${B}`;
        return `%${B}`
    }

    function FEB(A) {
        let B = new Uint8Array(A.byteLength),
            Q = 0;
        for (let Z = 0; Z < A.byteLength; ++Z) {
            let D = A[Z];
            if (D !== 37) B[Q++] = D;
            else if (D === 37 && (!DEB(A[Z + 1]) || !DEB(A[Z + 2]))) B[Q++] = D;
            else {
                let G = parseInt(String.fromCodePoint(A[Z + 1], A[Z + 2]), 16);
                B[Q++] = G, Z += 2
            }
        }
        return B.slice(0, Q)
    }

    function ve6(A) {
        let B = GEB(A);
        return FEB(B)
    }

    function TU0(A) {
        return A <= 31 || A > 126
    }
    var be6 = new Set([p6(" "), p6('"'), p6("<"), p6(">"), p6("`")]);

    function fe6(A) {
        return TU0(A) || be6.has(A)
    }
    var he6 = new Set([p6(" "), p6('"'), p6("#"), p6("<"), p6(">")]);

    function PU0(A) {
        return TU0(A) || he6.has(A)
    }

    function ge6(A) {
        return PU0(A) || A === p6("'")
    }
    var ue6 = new Set([p6("?"), p6("`"), p6("{"), p6("}"), p6("^")]);

    function IEB(A) {
        return PU0(A) || ue6.has(A)
    }
    var me6 = new Set([p6("/"), p6(":"), p6(";"), p6("="), p6("@"), p6("["), p6("\\"), p6("]"), p6("|")]);

    function YEB(A) {
        return IEB(A) || me6.has(A)
    }
    var de6 = new Set([p6("$"), p6("%"), p6("&"), p6("+"), p6(",")]);

    function ce6(A) {
        return YEB(A) || de6.has(A)
    }
    var le6 = new Set([p6("!"), p6("'"), p6("("), p6(")"), p6("~")]);

    function pe6(A) {
        return ce6(A) || le6.has(A)
    }

    function WEB(A, B) {
        let Q = GEB(A),
            Z = "";
        for (let D of Q)
            if (!B(D)) Z += String.fromCharCode(D);
            else Z += xe6(D);
        return Z
    }

    function ie6(A, B) {
        return WEB(String.fromCodePoint(A), B)
    }

    function ne6(A, B, Q = !1) {
        let Z = "";
        for (let D of A)
            if (Q && D === " ") Z += "+";
            else Z += WEB(D, B);
        return Z
    }
    JEB.exports = {
        isC0ControlPercentEncode: TU0,
        isFragmentPercentEncode: fe6,
        isQueryPercentEncode: PU0,
        isSpecialQueryPercentEncode: ge6,
        isPathPercentEncode: IEB,
        isUserinfoPercentEncode: YEB,
        isURLEncodedPercentEncode: pe6,
        percentDecodeString: ve6,
        percentDecodeBytes: FEB,
        utf8PercentEncodeString: ne6,
        utf8PercentEncodeCodePoint: ie6
    }
});