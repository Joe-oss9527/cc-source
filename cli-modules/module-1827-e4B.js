var e4B = E((qn5, t4B) => {
    var Ej1 = mK0();

    function HT6() {
        let A = {},
            B = Object.keys(Ej1);
        for (let Q = B.length, Z = 0; Z < Q; Z++) A[B[Z]] = {
            distance: -1,
            parent: null
        };
        return A
    }

    function zT6(A) {
        let B = HT6(),
            Q = [A];
        B[A].distance = 0;
        while (Q.length) {
            let Z = Q.pop(),
                D = Object.keys(Ej1[Z]);
            for (let G = D.length, F = 0; F < G; F++) {
                let I = D[F],
                    Y = B[I];
                if (Y.distance === -1) Y.distance = B[Z].distance + 1, Y.parent = Z, Q.unshift(I)
            }
        }
        return B
    }

    function ET6(A, B) {
        return function(Q) {
            return B(A(Q))
        }
    }

    function UT6(A, B) {
        let Q = [B[A].parent, A],
            Z = Ej1[B[A].parent][A],
            D = B[A].parent;
        while (B[D].parent) Q.unshift(B[D].parent), Z = ET6(Ej1[B[D].parent][D], Z), D = B[D].parent;
        return Z.conversion = Q, Z
    }
    t4B.exports = function(A) {
        let B = zT6(A),
            Q = {},
            Z = Object.keys(B);
        for (let D = Z.length, G = 0; G < D; G++) {
            let F = Z[G];
            if (B[F].parent === null) continue;
            Q[F] = UT6(F, B)
        }
        return Q
    }
});