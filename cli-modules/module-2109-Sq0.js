var Sq0 = E((KG3, nRB) => {
    nRB.exports = function A(B, Q) {
        return Q = Q || Object.create(null), [B, Q].reduce((Z, D) => {
            return Object.keys(D).forEach((G) => {
                Z[G] = D[G]
            }), Z
        }, Object.create(null))
    }
});