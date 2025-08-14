var fWB = E((I23, bWB) => {
    var {
        defineProperty: ek1,
        getOwnPropertyDescriptor: nm6,
        getOwnPropertyNames: am6
    } = Object, sm6 = Object.prototype.hasOwnProperty, rm6 = (A, B) => ek1(A, "name", {
        value: B,
        configurable: !0
    }), om6 = (A, B) => {
        for (var Q in B) ek1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, tm6 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of am6(B))
                if (!sm6.call(A, D) && D !== Q) ek1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = nm6(B, D)) || Z.enumerable
                })
        }
        return A
    }, em6 = (A) => tm6(ek1({}, "__esModule", {
        value: !0
    }), A), xWB = {};
    om6(xWB, {
        buildQueryString: () => vWB
    });
    bWB.exports = em6(xWB);
    var rz0 = _WB();

    function vWB(A) {
        let B = [];
        for (let Q of Object.keys(A).sort()) {
            let Z = A[Q];
            if (Q = rz0.escapeUri(Q), Array.isArray(Z))
                for (let D = 0, G = Z.length; D < G; D++) B.push(`${Q}=${rz0.escapeUri(Z[D])}`);
            else {
                let D = Q;
                if (Z || typeof Z === "string") D += `=${rz0.escapeUri(Z)}`;
                B.push(D)
            }
        }
        return B.join("&")
    }
    rm6(vWB, "buildQueryString")
});