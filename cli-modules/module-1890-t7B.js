var t7B = E((l13, o7B) => {
    var r7B = Mm(),
        k_6 = (A, B) => {
            let Q = r7B(A, null, !0),
                Z = r7B(B, null, !0),
                D = Q.compare(Z);
            if (D === 0) return null;
            let G = D > 0,
                F = G ? Q : Z,
                I = G ? Z : Q,
                Y = !!F.prerelease.length;
            if (!!I.prerelease.length && !Y) {
                if (!I.patch && !I.minor) return "major";
                if (I.compareMain(F) === 0) {
                    if (I.minor && !I.patch) return "minor";
                    return "patch"
                }
            }
            let J = Y ? "pre" : "";
            if (Q.major !== Z.major) return J + "major";
            if (Q.minor !== Z.minor) return J + "minor";
            if (Q.patch !== Z.patch) return J + "patch";
            return "prerelease"
        };
    o7B.exports = k_6
});