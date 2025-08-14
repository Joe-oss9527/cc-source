var JGB = E((YGB) => {
    Object.defineProperty(YGB, "__esModule", {
        value: !0
    });
    YGB.uint32ArrayFrom = void 0;

    function pv6(A) {
        if (!Uint32Array.from) {
            var B = new Uint32Array(A.length),
                Q = 0;
            while (Q < A.length) B[Q] = A[Q], Q += 1;
            return B
        }
        return Uint32Array.from(A)
    }
    YGB.uint32ArrayFrom = pv6
});