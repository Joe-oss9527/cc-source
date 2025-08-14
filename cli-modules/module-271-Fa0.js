var Fa0 = E((Ai8, Ga0) => {
    Ga0.exports = function(A, B) {
        return Object.keys(B).forEach(function(Q) {
            A[Q] = A[Q] || B[Q]
        }), A
    }
});