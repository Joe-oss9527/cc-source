var kg2 = E((jg2) => {
    Object.defineProperty(jg2, "__esModule", {
        value: !0
    });
    jg2.merge = void 0;
    var Og2 = Rg2(),
        qZ6 = 20;

    function NZ6(...A) {
        let B = A.shift(),
            Q = new WeakMap;
        while (A.length > 0) B = Pg2(B, A.shift(), 0, Q);
        return B
    }
    jg2.merge = NZ6;

    function RY0(A) {
        if (wT1(A)) return A.slice();
        return A
    }

    function Pg2(A, B, Q = 0, Z) {
        let D;
        if (Q > qZ6) return;
        if (Q++, UT1(A) || UT1(B) || Sg2(B)) D = RY0(B);
        else if (wT1(A)) {
            if (D = A.slice(), wT1(B))
                for (let G = 0, F = B.length; G < F; G++) D.push(RY0(B[G]));
            else if (w31(B)) {
                let G = Object.keys(B);
                for (let F = 0, I = G.length; F < I; F++) {
                    let Y = G[F];
                    D[Y] = RY0(B[Y])
                }
            }
        } else if (w31(A))
            if (w31(B)) {
                if (!LZ6(A, B)) return B;
                D = Object.assign({}, A);
                let G = Object.keys(B);
                for (let F = 0, I = G.length; F < I; F++) {
                    let Y = G[F],
                        W = B[Y];
                    if (UT1(W))
                        if (typeof W === "undefined") delete D[Y];
                        else D[Y] = W;
                    else {
                        let J = D[Y],
                            X = W;
                        if (Tg2(A, Y, Z) || Tg2(B, Y, Z)) delete D[Y];
                        else {
                            if (w31(J) && w31(X)) {
                                let V = Z.get(J) || [],
                                    K = Z.get(X) || [];
                                V.push({
                                    obj: A,
                                    key: Y
                                }), K.push({
                                    obj: B,
                                    key: Y
                                }), Z.set(J, V), Z.set(X, K)
                            }
                            D[Y] = Pg2(D[Y], W, Q, Z)
                        }
                    }
                }
            } else D = B;
        return D
    }

    function Tg2(A, B, Q) {
        let Z = Q.get(A[B]) || [];
        for (let D = 0, G = Z.length; D < G; D++) {
            let F = Z[D];
            if (F.key === B && F.obj === A) return !0
        }
        return !1
    }

    function wT1(A) {
        return Array.isArray(A)
    }

    function Sg2(A) {
        return typeof A === "function"
    }

    function w31(A) {
        return !UT1(A) && !wT1(A) && !Sg2(A) && typeof A === "object"
    }

    function UT1(A) {
        return typeof A === "string" || typeof A === "number" || typeof A === "boolean" || typeof A === "undefined" || A instanceof Date || A instanceof RegExp || A === null
    }

    function LZ6(A, B) {
        if (!Og2.isPlainObject(A) || !Og2.isPlainObject(B)) return !1;
        return !0
    }
});