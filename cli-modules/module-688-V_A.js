var V_A = E((c85, X_A) => {
    X_A.exports = W_A;

    function W_A(A, B, Q) {
        if (A instanceof RegExp) A = Y_A(A, Q);
        if (B instanceof RegExp) B = Y_A(B, Q);
        var Z = J_A(A, B, Q);
        return Z && {
            start: Z[0],
            end: Z[1],
            pre: Q.slice(0, Z[0]),
            body: Q.slice(Z[0] + A.length, Z[1]),
            post: Q.slice(Z[1] + B.length)
        }
    }

    function Y_A(A, B) {
        var Q = B.match(A);
        return Q ? Q[0] : null
    }
    W_A.range = J_A;

    function J_A(A, B, Q) {
        var Z, D, G, F, I, Y = Q.indexOf(A),
            W = Q.indexOf(B, Y + 1),
            J = Y;
        if (Y >= 0 && W > 0) {
            if (A === B) return [Y, W];
            Z = [], G = Q.length;
            while (J >= 0 && !I) {
                if (J == Y) Z.push(J), Y = Q.indexOf(A, J + 1);
                else if (Z.length == 1) I = [Z.pop(), W];
                else {
                    if (D = Z.pop(), D < G) G = D, F = W;
                    W = Q.indexOf(B, J + 1)
                }
                J = Y < W && Y >= 0 ? Y : W
            }
            if (Z.length) I = [G, F]
        }
        return I
    }
});