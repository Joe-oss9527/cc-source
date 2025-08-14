var bLB = E((e33, vLB) => {
    var xLB = W1("child_process"),
        yLB = xLB.spawn,
        X48 = xLB.exec;
    vLB.exports = function(A, B, Q) {
        if (typeof B === "function" && Q === void 0) Q = B, B = void 0;
        if (A = parseInt(A), Number.isNaN(A))
            if (Q) return Q(new Error("pid must be a number"));
            else throw new Error("pid must be a number");
        var Z = {},
            D = {};
        switch (Z[A] = [], D[A] = 1, process.platform) {
            case "win32":
                X48("taskkill /pid " + A + " /T /F", Q);
                break;
            case "darwin":
                m$0(A, Z, D, function(G) {
                    return yLB("pgrep", ["-P", G])
                }, function() {
                    kLB(Z, B, Q)
                });
                break;
            default:
                m$0(A, Z, D, function(G) {
                    return yLB("ps", ["-o", "pid", "--no-headers", "--ppid", G])
                }, function() {
                    kLB(Z, B, Q)
                });
                break
        }
    };

    function kLB(A, B, Q) {
        var Z = {};
        try {
            Object.keys(A).forEach(function(D) {
                if (A[D].forEach(function(G) {
                        if (!Z[G]) _LB(G, B), Z[G] = 1
                    }), !Z[D]) _LB(D, B), Z[D] = 1
            })
        } catch (D) {
            if (Q) return Q(D);
            else throw D
        }
        if (Q) return Q()
    }

    function _LB(A, B) {
        try {
            process.kill(parseInt(A, 10), B)
        } catch (Q) {
            if (Q.code !== "ESRCH") throw Q
        }
    }

    function m$0(A, B, Q, Z, D) {
        var G = Z(A),
            F = "";
        G.stdout.on("data", function(W) {
            var W = W.toString("ascii");
            F += W
        });
        var I = function(Y) {
            if (delete Q[A], Y != 0) {
                if (Object.keys(Q).length == 0) D();
                return
            }
            F.match(/\d+/g).forEach(function(W) {
                W = parseInt(W, 10), B[A].push(W), B[W] = [], Q[W] = 1, m$0(W, B, Q, Z, D)
            })
        };
        G.on("close", I)
    }
});