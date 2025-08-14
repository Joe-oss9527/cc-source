var $p = E((_s0) => {
    Object.defineProperty(_s0, "__esModule", {
        value: !0
    });
    _s0._getSortedObject = _s0._DJB2Object = _s0._DJB2 = void 0;
    var Uy9 = kV1(),
        wy9 = (A) => {
            let B = 0;
            for (let Q = 0; Q < A.length; Q++) {
                let Z = A.charCodeAt(Q);
                B = (B << 5) - B + Z, B = B & B
            }
            return String(B >>> 0)
        };
    _s0._DJB2 = wy9;
    var $y9 = (A, B) => {
        return _s0._DJB2(JSON.stringify(_s0._getSortedObject(A, B)))
    };
    _s0._DJB2Object = $y9;
    var qy9 = (A, B) => {
        if (A == null) return null;
        let Q = Object.keys(A).sort(),
            Z = {};
        return Q.forEach((D) => {
            let G = A[D];
            if (B === 0 || Uy9._typeOf(G) !== "object") {
                Z[D] = G;
                return
            }
            Z[D] = _s0._getSortedObject(G, B != null ? B - 1 : B)
        }), Z
    };
    _s0._getSortedObject = qy9
});