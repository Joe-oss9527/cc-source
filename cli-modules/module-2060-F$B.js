var F$B = E((t93, G$B) => {
    var mD1 = W1("buffer").Buffer,
        Nw0 = W1("buffer").SlowBuffer;
    G$B.exports = gx1;

    function gx1(A, B) {
        if (!mD1.isBuffer(A) || !mD1.isBuffer(B)) return !1;
        if (A.length !== B.length) return !1;
        var Q = 0;
        for (var Z = 0; Z < A.length; Z++) Q |= A[Z] ^ B[Z];
        return Q === 0
    }
    gx1.install = function() {
        mD1.prototype.equal = Nw0.prototype.equal = function A(B) {
            return gx1(this, B)
        }
    };
    var l28 = mD1.prototype.equal,
        p28 = Nw0.prototype.equal;
    gx1.restore = function() {
        mD1.prototype.equal = l28, Nw0.prototype.equal = p28
    }
});