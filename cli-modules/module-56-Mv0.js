var Mv0 = E((Lv0) => {
    Object.defineProperty(Lv0, "__esModule", {
        value: !0
    });

    function qv0(A, B, Q) {
        let Z = B.match(/([a-z_]+)\.(.*)/i);
        if (Z === null) A[B] = Q;
        else {
            let D = A[Z[1]];
            qv0(D, Z[2], Q)
        }
    }

    function MQ9(A, B, Q = {}) {
        return Array.isArray(B) ? Nv0(A, B, Q) : RQ9(A, B, Q)
    }

    function Nv0(A, B, Q) {
        let Z = B.find((D) => D.name === A.name);
        if (Z) {
            for (let [D, G] of Object.entries(Q)) qv0(Z, D, G);
            return B
        }
        return [...B, A]
    }

    function RQ9(A, B, Q) {
        return (D) => {
            let G = B(D);
            if (A.allowExclusionByUser) {
                if (!G.find((I) => I.name === A.name)) return G
            }
            return Nv0(A, G, Q)
        }
    }
    Lv0.addOrUpdateIntegration = MQ9
});