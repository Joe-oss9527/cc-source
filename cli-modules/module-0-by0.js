var by0 = E((ah8, vy0) => {
    vy0.exports = xy0;
    xy0.sync = BtB;
    var ky0 = W1("fs");

    function AtB(A, B) {
        var Q = B.pathExt !== void 0 ? B.pathExt : process.env.PATHEXT;
        if (!Q) return !0;
        if (Q = Q.split(";"), Q.indexOf("") !== -1) return !0;
        for (var Z = 0; Z < Q.length; Z++) {
            var D = Q[Z].toLowerCase();
            if (D && A.substr(-D.length).toLowerCase() === D) return !0
        }
        return !1
    }

    function _y0(A, B, Q) {
        if (!A.isSymbolicLink() && !A.isFile()) return !1;
        return AtB(B, Q)
    }

    function xy0(A, B, Q) {
        ky0.stat(A, function(Z, D) {
            Q(Z, Z ? !1 : _y0(D, A, B))
        })
    }

    function BtB(A, B) {
        return _y0(ky0.statSync(A), A, B)
    }
});