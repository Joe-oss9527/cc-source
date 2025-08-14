var vU0 = E((V93, yEB) => {
    var {
        utf8Encode: j18,
        utf8DecodeWithoutBOM: REB
    } = Kx1(), {
        percentDecodeBytes: OEB,
        utf8PercentEncodeString: TEB,
        isURLEncodedPercentEncode: PEB
    } = Cx1();

    function SEB(A) {
        return A.codePointAt(0)
    }

    function y18(A) {
        let B = x18(A, SEB("&")),
            Q = [];
        for (let Z of B) {
            if (Z.length === 0) continue;
            let D, G, F = Z.indexOf(SEB("="));
            if (F >= 0) D = Z.slice(0, F), G = Z.slice(F + 1);
            else D = Z, G = new Uint8Array(0);
            D = jEB(D, 43, 32), G = jEB(G, 43, 32);
            let I = REB(OEB(D)),
                Y = REB(OEB(G));
            Q.push([I, Y])
        }
        return Q
    }

    function k18(A) {
        return y18(j18(A))
    }

    function _18(A) {
        let B = "";
        for (let [Q, Z] of A.entries()) {
            let D = TEB(Z[0], PEB, !0),
                G = TEB(Z[1], PEB, !0);
            if (Q !== 0) B += "&";
            B += `${D}=${G}`
        }
        return B
    }

    function x18(A, B) {
        let Q = [],
            Z = 0,
            D = A.indexOf(B);
        while (D >= 0) Q.push(A.slice(Z, D)), Z = D + 1, D = A.indexOf(B, Z);
        if (Z !== A.length) Q.push(A.slice(Z));
        return Q
    }

    function jEB(A, B, Q) {
        let Z = A.indexOf(B);
        while (Z >= 0) A[Z] = Q, Z = A.indexOf(B, Z + 1);
        return A
    }
    yEB.exports = {
        parseUrlencodedString: k18,
        serializeUrlencoded: _18
    }
});