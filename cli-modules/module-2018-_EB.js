var _EB = E((v18) => {
    var kEB = Jx1(),
        Ux1 = Vx1();
    v18.convert = (A, B, {
        context: Q = "The provided value"
    } = {}) => {
        if (typeof B !== "function") throw new A.TypeError(Q + " is not a function");

        function Z(...D) {
            let G = Ux1.tryWrapperForImpl(this),
                F;
            for (let I = 0; I < D.length; I++) D[I] = Ux1.tryWrapperForImpl(D[I]);
            return F = Reflect.apply(B, G, D), F = kEB.any(F, {
                context: Q,
                globals: A
            }), F
        }
        return Z.construct = (...D) => {
            for (let F = 0; F < D.length; F++) D[F] = Ux1.tryWrapperForImpl(D[F]);
            let G = Reflect.construct(B, D);
            return G = kEB.any(G, {
                context: Q,
                globals: A
            }), G
        }, Z[Ux1.wrapperSymbol] = B, Z.objectReference = B, Z
    }
});