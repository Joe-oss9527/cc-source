var HY0 = E((oj2) => {
    Object.defineProperty(oj2, "__esModule", {
        value: !0
    });
    oj2.createConstMap = void 0;

    function y06(A) {
        let B = {},
            Q = A.length;
        for (let Z = 0; Z < Q; Z++) {
            let D = A[Z];
            if (D) B[String(D).toUpperCase().replace(/[-.]/g, "_")] = D
        }
        return B
    }
    oj2.createConstMap = y06
});