var iZB = E((J03, pZB) => {
    var mZB = kE(),
        sH0 = i71(),
        {
            ANY: aH0
        } = sH0,
        ZD1 = We(),
        rH0 = yE(),
        Nx6 = (A, B, Q = {}) => {
            if (A === B) return !0;
            A = new mZB(A, Q), B = new mZB(B, Q);
            let Z = !1;
            A: for (let D of A.set) {
                for (let G of B.set) {
                    let F = Mx6(D, G, Q);
                    if (Z = Z || F !== null, F) continue A
                }
                if (Z) return !1
            }
            return !0
        },
        Lx6 = [new sH0(">=0.0.0-0")],
        dZB = [new sH0(">=0.0.0")],
        Mx6 = (A, B, Q) => {
            if (A === B) return !0;
            if (A.length === 1 && A[0].semver === aH0)
                if (B.length === 1 && B[0].semver === aH0) return !0;
                else if (Q.includePrerelease) A = Lx6;
            else A = dZB;
            if (B.length === 1 && B[0].semver === aH0)
                if (Q.includePrerelease) return !0;
                else B = dZB;
            let Z = new Set,
                D, G;
            for (let K of A)
                if (K.operator === ">" || K.operator === ">=") D = cZB(D, K, Q);
                else if (K.operator === "<" || K.operator === "<=") G = lZB(G, K, Q);
            else Z.add(K.semver);
            if (Z.size > 1) return null;
            let F;
            if (D && G) {
                if (F = rH0(D.semver, G.semver, Q), F > 0) return null;
                else if (F === 0 && (D.operator !== ">=" || G.operator !== "<=")) return null
            }
            for (let K of Z) {
                if (D && !ZD1(K, String(D), Q)) return null;
                if (G && !ZD1(K, String(G), Q)) return null;
                for (let C of B)
                    if (!ZD1(K, String(C), Q)) return !1;
                return !0
            }
            let I, Y, W, J, X = G && !Q.includePrerelease && G.semver.prerelease.length ? G.semver : !1,
                V = D && !Q.includePrerelease && D.semver.prerelease.length ? D.semver : !1;
            if (X && X.prerelease.length === 1 && G.operator === "<" && X.prerelease[0] === 0) X = !1;
            for (let K of B) {
                if (J = J || K.operator === ">" || K.operator === ">=", W = W || K.operator === "<" || K.operator === "<=", D) {
                    if (V) {
                        if (K.semver.prerelease && K.semver.prerelease.length && K.semver.major === V.major && K.semver.minor === V.minor && K.semver.patch === V.patch) V = !1
                    }
                    if (K.operator === ">" || K.operator === ">=") {
                        if (I = cZB(D, K, Q), I === K && I !== D) return !1
                    } else if (D.operator === ">=" && !ZD1(D.semver, String(K), Q)) return !1
                }
                if (G) {
                    if (X) {
                        if (K.semver.prerelease && K.semver.prerelease.length && K.semver.major === X.major && K.semver.minor === X.minor && K.semver.patch === X.patch) X = !1
                    }
                    if (K.operator === "<" || K.operator === "<=") {
                        if (Y = lZB(G, K, Q), Y === K && Y !== G) return !1
                    } else if (G.operator === "<=" && !ZD1(G.semver, String(K), Q)) return !1
                }
                if (!K.operator && (G || D) && F !== 0) return !1
            }
            if (D && W && !G && F !== 0) return !1;
            if (G && J && !D && F !== 0) return !1;
            if (V || X) return !1;
            return !0
        },
        cZB = (A, B, Q) => {
            if (!A) return B;
            let Z = rH0(A.semver, B.semver, Q);
            return Z > 0 ? A : Z < 0 ? B : B.operator === ">" && A.operator === ">=" ? B : A
        },
        lZB = (A, B, Q) => {
            if (!A) return B;
            let Z = rH0(A.semver, B.semver, Q);
            return Z < 0 ? A : Z > 0 ? B : B.operator === "<" && A.operator === "<=" ? B : A
        };
    pZB.exports = Nx6
});