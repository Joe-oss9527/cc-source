var GYB = E((ZYB) => {
    Object.defineProperty(ZYB, "__esModule", {
        value: !0
    });
    ZYB.uint32ArrayFrom = void 0;

    function Ug6(A) {
        if (!Uint32Array.from) {
            var B = new Uint32Array(A.length),
                Q = 0;
            while (Q < A.length) B[Q] = A[Q], Q += 1;
            return B
        }
        return Uint32Array.from(A)
    }
    ZYB.uint32ArrayFrom = Ug6
});