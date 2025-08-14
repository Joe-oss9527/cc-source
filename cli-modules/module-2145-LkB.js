var LkB = E((rL3, NkB) => {
    NkB.exports = class A extends Array {
        constructor(B) {
            super(B && B.length || 0);
            if (B)
                for (var Q in B) this[Q] = B[Q]
        }
        item(B) {
            return this[B] || null
        }
    }
});