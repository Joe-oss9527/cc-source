var cR0 = E((Rj3, bfB) => {
    var gd = j4();
    j8();
    gd.mgf = gd.mgf || {};
    var Pw8 = bfB.exports = gd.mgf.mgf1 = gd.mgf1 = gd.mgf1 || {};
    Pw8.create = function(A) {
        var B = {
            generate: function(Q, Z) {
                var D = new gd.util.ByteBuffer,
                    G = Math.ceil(Z / A.digestLength);
                for (var F = 0; F < G; F++) {
                    var I = new gd.util.ByteBuffer;
                    I.putInt32(F), A.start(), A.update(Q + I.getBytes()), D.putBuffer(A.digest())
                }
                return D.truncate(D.length() - Z), D.getBytes()
            }
        };
        return B
    }
});