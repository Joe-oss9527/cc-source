var uZB = E((W03, gZB) => {
    var $x6 = We(),
        qx6 = yE();
    gZB.exports = (A, B, Q) => {
        let Z = [],
            D = null,
            G = null,
            F = A.sort((J, X) => qx6(J, X, Q));
        for (let J of F)
            if ($x6(J, B, Q)) {
                if (G = J, !D) D = J
            } else {
                if (G) Z.push([D, G]);
                G = null, D = null
            } if (D) Z.push([D, null]);
        let I = [];
        for (let [J, X] of Z)
            if (J === X) I.push(J);
            else if (!X && J === F[0]) I.push("*");
        else if (!X) I.push(`>=${J}`);
        else if (J === F[0]) I.push(`<=${X}`);
        else I.push(`${J} - ${X}`);
        let Y = I.join(" || "),
            W = typeof B.raw === "string" ? B.raw : String(B);
        return Y.length < W.length ? Y : B
    }
});