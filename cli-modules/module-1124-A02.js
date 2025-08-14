var A02 = E((EH5, e12) => {
    var bF4 = d40();

    function fF4(A) {
        let B = ["mkdir", "realpath", "stat", "rmdir", "utimes"],
            Q = {
                ...A
            };
        return B.forEach((Z) => {
            Q[Z] = (...D) => {
                let G = D.pop(),
                    F;
                try {
                    F = A[`${Z}Sync`](...D)
                } catch (I) {
                    return G(I)
                }
                G(null, F)
            }
        }), Q
    }

    function hF4(A) {
        return (...B) => new Promise((Q, Z) => {
            B.push((D, G) => {
                if (D) Z(D);
                else Q(G)
            }), A(...B)
        })
    }

    function gF4(A) {
        return (...B) => {
            let Q, Z;
            if (B.push((D, G) => {
                    Q = D, Z = G
                }), A(...B), Q) throw Q;
            return Z
        }
    }

    function uF4(A) {
        if (A = {
                ...A
            }, A.fs = fF4(A.fs || bF4), typeof A.retries === "number" && A.retries > 0 || A.retries && typeof A.retries.retries === "number" && A.retries.retries > 0) throw Object.assign(new Error("Cannot use retries with the sync api"), {
            code: "ESYNC"
        });
        return A
    }
    e12.exports = {
        toPromise: hF4,
        toSync: gF4,
        toSyncOptions: uF4
    }
});