var bo = E((yR5, WO1) => {
    var {
        isUtf8: oN2
    } = W1("buffer"), {
        hasBlob: kn4
    } = VP(), _n4 = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 1, 1, 1, 1, 0, 0, 1, 1, 0, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 0, 1, 0];

    function xn4(A) {
        return A >= 1000 && A <= 1014 && A !== 1004 && A !== 1005 && A !== 1006 || A >= 3000 && A <= 4999
    }

    function GF0(A) {
        let B = A.length,
            Q = 0;
        while (Q < B)
            if ((A[Q] & 128) === 0) Q++;
            else if ((A[Q] & 224) === 192) {
            if (Q + 1 === B || (A[Q + 1] & 192) !== 128 || (A[Q] & 254) === 192) return !1;
            Q += 2
        } else if ((A[Q] & 240) === 224) {
            if (Q + 2 >= B || (A[Q + 1] & 192) !== 128 || (A[Q + 2] & 192) !== 128 || A[Q] === 224 && (A[Q + 1] & 224) === 128 || A[Q] === 237 && (A[Q + 1] & 224) === 160) return !1;
            Q += 3
        } else if ((A[Q] & 248) === 240) {
            if (Q + 3 >= B || (A[Q + 1] & 192) !== 128 || (A[Q + 2] & 192) !== 128 || (A[Q + 3] & 192) !== 128 || A[Q] === 240 && (A[Q + 1] & 240) === 128 || A[Q] === 244 && A[Q + 1] > 143 || A[Q] > 244) return !1;
            Q += 4
        } else return !1;
        return !0
    }

    function vn4(A) {
        return kn4 && typeof A === "object" && typeof A.arrayBuffer === "function" && typeof A.type === "string" && typeof A.stream === "function" && (A[Symbol.toStringTag] === "Blob" || A[Symbol.toStringTag] === "File")
    }
    WO1.exports = {
        isBlob: vn4,
        isValidStatusCode: xn4,
        isValidUTF8: GF0,
        tokenChars: _n4
    };
    if (oN2) WO1.exports.isValidUTF8 = function(A) {
        return A.length < 24 ? GF0(A) : oN2(A)
    };
    else if (!process.env.WS_NO_UTF_8_VALIDATE) try {
        let A = (() => {
            throw new Error("Cannot require module " + "utf-8-validate");
        })();
        WO1.exports.isValidUTF8 = function(B) {
            return B.length < 32 ? GF0(B) : A(B)
        }
    } catch (A) {}
});