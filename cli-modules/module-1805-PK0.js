var PK0 = E((oi5, Q4B) => {
    var pR6 = YJ(),
        iR6 = Mm(),
        {
            safeRe: Yj1,
            t: Wj1
        } = Ie(),
        nR6 = (A, B) => {
            if (A instanceof pR6) return A;
            if (typeof A === "number") A = String(A);
            if (typeof A !== "string") return null;
            B = B || {};
            let Q = null;
            if (!B.rtl) Q = A.match(B.includePrerelease ? Yj1[Wj1.COERCEFULL] : Yj1[Wj1.COERCE]);
            else {
                let Y = B.includePrerelease ? Yj1[Wj1.COERCERTLFULL] : Yj1[Wj1.COERCERTL],
                    W;
                while ((W = Y.exec(A)) && (!Q || Q.index + Q[0].length !== A.length)) {
                    if (!Q || W.index + W[0].length !== Q.index + Q[0].length) Q = W;
                    Y.lastIndex = W.index + W[1].length + W[2].length
                }
                Y.lastIndex = -1
            }
            if (Q === null) return null;
            let Z = Q[2],
                D = Q[3] || "0",
                G = Q[4] || "0",
                F = B.includePrerelease && Q[5] ? `-${Q[5]}` : "",
                I = B.includePrerelease && Q[6] ? `+${Q[6]}` : "";
            return iR6(`${Z}.${D}.${G}${F}${I}`, B)
        };
    Q4B.exports = nR6
});