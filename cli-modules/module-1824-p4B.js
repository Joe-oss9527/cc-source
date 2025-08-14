var p4B = E((Un5, l4B) => {
    var XT6 = d4B(),
        VT6 = Array.prototype.concat,
        KT6 = Array.prototype.slice,
        c4B = l4B.exports = function A(B) {
            var Q = [];
            for (var Z = 0, D = B.length; Z < D; Z++) {
                var G = B[Z];
                if (XT6(G)) Q = VT6.call(Q, KT6.call(G));
                else Q.push(G)
            }
            return Q
        };
    c4B.wrap = function(A) {
        return function() {
            return A(c4B(arguments))
        }
    }
});