var WQA = E((se8, YQA) => {
    var ji9 = /^[-+]?0x[a-fA-F0-9]+$/,
        yi9 = /^([\-\+])?(0*)(\.[0-9]+([eE]\-?[0-9]+)?|[0-9]+(\.[0-9]+([eE]\-?[0-9]+)?)?)$/;
    if (!Number.parseInt && window.parseInt) Number.parseInt = window.parseInt;
    if (!Number.parseFloat && window.parseFloat) Number.parseFloat = window.parseFloat;
    var ki9 = {
        hex: !0,
        leadingZeros: !0,
        decimalPoint: ".",
        eNotation: !0
    };

    function _i9(A, B = {}) {
        if (B = Object.assign({}, ki9, B), !A || typeof A !== "string") return A;
        let Q = A.trim();
        if (B.skipLike !== void 0 && B.skipLike.test(Q)) return A;
        else if (B.hex && ji9.test(Q)) return Number.parseInt(Q, 16);
        else {
            let Z = yi9.exec(Q);
            if (Z) {
                let D = Z[1],
                    G = Z[2],
                    F = xi9(Z[3]),
                    I = Z[4] || Z[6];
                if (!B.leadingZeros && G.length > 0 && D && Q[2] !== ".") return A;
                else if (!B.leadingZeros && G.length > 0 && !D && Q[1] !== ".") return A;
                else {
                    let Y = Number(Q),
                        W = "" + Y;
                    if (W.search(/[eE]/) !== -1)
                        if (B.eNotation) return Y;
                        else return A;
                    else if (I)
                        if (B.eNotation) return Y;
                        else return A;
                    else if (Q.indexOf(".") !== -1)
                        if (W === "0" && F === "") return Y;
                        else if (W === F) return Y;
                    else if (D && W === "-" + F) return Y;
                    else return A;
                    if (G)
                        if (F === W) return Y;
                        else if (D + F === W) return Y;
                    else return A;
                    if (Q === W) return Y;
                    else if (Q === D + W) return Y;
                    return A
                }
            } else return A
        }
    }

    function xi9(A) {
        if (A && A.indexOf(".") !== -1) {
            if (A = A.replace(/0+$/, ""), A === ".") A = "0";
            else if (A[0] === ".") A = "0" + A;
            else if (A[A.length - 1] === ".") A = A.substr(0, A.length - 1);
            return A
        }
        return A
    }
    YQA.exports = _i9
});