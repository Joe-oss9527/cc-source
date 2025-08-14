var $b1 = E((aX3, ePB) => {
    ePB.exports = {
        indexOf: function(A, B) {
            var Q, Z;
            if (Array.prototype.indexOf) return A.indexOf(B);
            for (Q = 0, Z = A.length; Q < Z; Q++)
                if (A[Q] === B) return Q;
            return -1
        },
        forEach: function(A, B, Q) {
            var Z, D;
            if (Array.prototype.forEach) return A.forEach(B, Q);
            for (Z = 0, D = A.length; Z < D; Z++) B.call(Q, A[Z], Z, A)
        },
        trim: function(A) {
            if (String.prototype.trim) return A.trim();
            return A.replace(/(^\s*)|(\s*$)/g, "")
        },
        spaceIndex: function(A) {
            var B = /\s|\n|\t/,
                Q = B.exec(A);
            return Q ? Q.index : -1
        }
    }
});