var EQB = E((hi5, LK0) => {
    var tM6 = XQB(),
        eM6 = KQB(),
        AR6 = HQB(),
        zQB = (A) => {
            if (typeof A !== "string" || A.length === 0) return 0;
            if (A = tM6(A), A.length === 0) return 0;
            A = A.replace(AR6(), "  ");
            let B = 0;
            for (let Q = 0; Q < A.length; Q++) {
                let Z = A.codePointAt(Q);
                if (Z <= 31 || Z >= 127 && Z <= 159) continue;
                if (Z >= 768 && Z <= 879) continue;
                if (Z > 65535) Q++;
                B += eM6(Z) ? 2 : 1
            }
            return B
        };
    LK0.exports = zQB;
    LK0.exports.default = zQB
});