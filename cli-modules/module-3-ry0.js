var ry0 = E((th8, sy0) => {
    var Ul = process.platform === "win32" || process.env.OSTYPE === "cygwin" || process.env.OSTYPE === "msys",
        ly0 = W1("path"),
        GtB = Ul ? ";" : ":",
        py0 = cy0(),
        iy0 = (A) => Object.assign(new Error(`not found: ${A}`), {
            code: "ENOENT"
        }),
        ny0 = (A, B) => {
            let Q = B.colon || GtB,
                Z = A.match(/\//) || Ul && A.match(/\\/) ? [""] : [...Ul ? [process.cwd()] : [], ...(B.path || process.env.PATH || "").split(Q)],
                D = Ul ? B.pathExt || process.env.PATHEXT || ".EXE;.CMD;.BAT;.COM" : "",
                G = Ul ? D.split(Q) : [""];
            if (Ul) {
                if (A.indexOf(".") !== -1 && G[0] !== "") G.unshift("")
            }
            return {
                pathEnv: Z,
                pathExt: G,
                pathExtExe: D
            }
        },
        ay0 = (A, B, Q) => {
            if (typeof B === "function") Q = B, B = {};
            if (!B) B = {};
            let {
                pathEnv: Z,
                pathExt: D,
                pathExtExe: G
            } = ny0(A, B), F = [], I = (W) => new Promise((J, X) => {
                if (W === Z.length) return B.all && F.length ? J(F) : X(iy0(A));
                let V = Z[W],
                    K = /^".*"$/.test(V) ? V.slice(1, -1) : V,
                    C = ly0.join(K, A),
                    H = !K && /^\.[\\\/]/.test(A) ? A.slice(0, 2) + C : C;
                J(Y(H, W, 0))
            }), Y = (W, J, X) => new Promise((V, K) => {
                if (X === D.length) return V(I(J + 1));
                let C = D[X];
                py0(W + C, {
                    pathExt: G
                }, (H, z) => {
                    if (!H && z)
                        if (B.all) F.push(W + C);
                        else return V(W + C);
                    return V(Y(W, J, X + 1))
                })
            });
            return Q ? I(0).then((W) => Q(null, W), Q) : I(0)
        },
        FtB = (A, B) => {
            B = B || {};
            let {
                pathEnv: Q,
                pathExt: Z,
                pathExtExe: D
            } = ny0(A, B), G = [];
            for (let F = 0; F < Q.length; F++) {
                let I = Q[F],
                    Y = /^".*"$/.test(I) ? I.slice(1, -1) : I,
                    W = ly0.join(Y, A),
                    J = !Y && /^\.[\\\/]/.test(A) ? A.slice(0, 2) + W : W;
                for (let X = 0; X < Z.length; X++) {
                    let V = J + Z[X];
                    try {
                        if (py0.sync(V, {
                                pathExt: D
                            }))
                            if (B.all) G.push(V);
                            else return V
                    } catch (K) {}
                }
            }
            if (B.all && G.length) return G;
            if (B.nothrow) return null;
            throw iy0(A)
        };
    sy0.exports = ay0;
    ay0.sync = FtB
});