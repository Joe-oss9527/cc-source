var $B0 = E((lfA) => {
    Object.defineProperty(lfA, "__esModule", {
        value: !0
    });
    lfA.argsArgArrayOrObject = void 0;
    var zlQ = Array.isArray,
        ElQ = Object.getPrototypeOf,
        UlQ = Object.prototype,
        wlQ = Object.keys;

    function $lQ(A) {
        if (A.length === 1) {
            var B = A[0];
            if (zlQ(B)) return {
                args: B,
                keys: null
            };
            if (qlQ(B)) {
                var Q = wlQ(B);
                return {
                    args: Q.map(function(Z) {
                        return B[Z]
                    }),
                    keys: Q
                }
            }
        }
        return {
            args: A,
            keys: null
        }
    }
    lfA.argsArgArrayOrObject = $lQ;

    function qlQ(A) {
        return A && typeof A === "object" && ElQ(A) === UlQ
    }
});