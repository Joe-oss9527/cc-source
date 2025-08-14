var yL0 = E((nL3, IkB) => {
    var SS = RD(),
        YU = IkB.exports = {
            valid: function(A) {
                return SS.assert(A, "list falsy"), SS.assert(A._previousSibling, "previous falsy"), SS.assert(A._nextSibling, "next falsy"), !0
            },
            insertBefore: function(A, B) {
                SS.assert(YU.valid(A) && YU.valid(B));
                var Q = A,
                    Z = A._previousSibling,
                    D = B,
                    G = B._previousSibling;
                Q._previousSibling = G, Z._nextSibling = D, G._nextSibling = Q, D._previousSibling = Z, SS.assert(YU.valid(A) && YU.valid(B))
            },
            replace: function(A, B) {
                if (SS.assert(YU.valid(A) && (B === null || YU.valid(B))), B !== null) YU.insertBefore(B, A);
                YU.remove(A), SS.assert(YU.valid(A) && (B === null || YU.valid(B)))
            },
            remove: function(A) {
                SS.assert(YU.valid(A));
                var B = A._previousSibling;
                if (B === A) return;
                var Q = A._nextSibling;
                B._nextSibling = Q, Q._previousSibling = B, A._previousSibling = A._nextSibling = A, SS.assert(YU.valid(A))
            }
        }
});