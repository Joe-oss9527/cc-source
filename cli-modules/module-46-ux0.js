var ux0 = E((gx0) => {
    Object.defineProperty(gx0, "__esModule", {
        value: !0
    });

    function fB9(A) {
        let B = {},
            Q = 0;
        while (Q < A.length) {
            let Z = A.indexOf("=", Q);
            if (Z === -1) break;
            let D = A.indexOf(";", Q);
            if (D === -1) D = A.length;
            else if (D < Z) {
                Q = A.lastIndexOf(";", Z - 1) + 1;
                continue
            }
            let G = A.slice(Q, Z).trim();
            if (B[G] === void 0) {
                let F = A.slice(Z + 1, D).trim();
                if (F.charCodeAt(0) === 34) F = F.slice(1, -1);
                try {
                    B[G] = F.indexOf("%") !== -1 ? decodeURIComponent(F) : F
                } catch (I) {
                    B[G] = F
                }
            }
            Q = D + 1
        }
        return B
    }
    gx0.parseCookie = fB9
});