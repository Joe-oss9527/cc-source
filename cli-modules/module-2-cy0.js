var cy0 = E((oh8, dy0) => {
    var rh8 = W1("fs"),
        xW1;
    if (process.platform === "win32" || global.TESTING_WINDOWS) xW1 = by0();
    else xW1 = my0();
    dy0.exports = $m1;
    $m1.sync = DtB;

    function $m1(A, B, Q) {
        if (typeof B === "function") Q = B, B = {};
        if (!Q) {
            if (typeof Promise !== "function") throw new TypeError("callback not provided");
            return new Promise(function(Z, D) {
                $m1(A, B || {}, function(G, F) {
                    if (G) D(G);
                    else Z(F)
                })
            })
        }
        xW1(A, B || {}, function(Z, D) {
            if (Z) {
                if (Z.code === "EACCES" || B && B.ignoreErrors) Z = null, D = !1
            }
            Q(Z, D)
        })
    }

    function DtB(A, B) {
        try {
            return xW1.sync(A, B || {})
        } catch (Q) {
            if (B && B.ignoreErrors || Q.code === "EACCES") return !1;
            else throw Q
        }
    }
});