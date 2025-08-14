var hVB = E((bVB) => {
    Object.defineProperty(bVB, "__esModule", {
        value: !0
    });
    bVB.uint32ArrayFrom = void 0;

    function Yp6(A) {
        if (!Uint32Array.from) {
            var B = new Uint32Array(A.length),
                Q = 0;
            while (Q < A.length) B[Q] = A[Q], Q += 1;
            return B
        }
        return Uint32Array.from(A)
    }
    bVB.uint32ArrayFrom = Yp6
});