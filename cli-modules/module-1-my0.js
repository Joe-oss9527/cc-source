var my0 = E((sh8, uy0) => {
    uy0.exports = hy0;
    hy0.sync = QtB;
    var fy0 = W1("fs");

    function hy0(A, B, Q) {
        fy0.stat(A, function(Z, D) {
            Q(Z, Z ? !1 : gy0(D, B))
        })
    }

    function QtB(A, B) {
        return gy0(fy0.statSync(A), B)
    }

    function gy0(A, B) {
        return A.isFile() && ZtB(A, B)
    }

    function ZtB(A, B) {
        var {
            mode: Q,
            uid: Z,
            gid: D
        } = A, G = B.uid !== void 0 ? B.uid : process.getuid && process.getuid(), F = B.gid !== void 0 ? B.gid : process.getgid && process.getgid(), I = parseInt("100", 8), Y = parseInt("010", 8), W = parseInt("001", 8), J = I | Y, X = Q & W || Q & Y && D === F || Q & I && Z === G || Q & J && G === 0;
        return X
    }
});