var p_B = E((c_B) => {
    Object.defineProperty(c_B, "__esModule", {
        value: !0
    });
    c_B.hyphenate = c_B.parse = void 0;

    function PK8(A) {
        let B = [],
            Q = 0,
            Z = 0,
            D = 0,
            G = 0,
            F = 0,
            I = null;
        while (Q < A.length) switch (A.charCodeAt(Q++)) {
            case 40:
                Z++;
                break;
            case 41:
                Z--;
                break;
            case 39:
                if (D === 0) D = 39;
                else if (D === 39 && A.charCodeAt(Q - 1) !== 92) D = 0;
                break;
            case 34:
                if (D === 0) D = 34;
                else if (D === 34 && A.charCodeAt(Q - 1) !== 92) D = 0;
                break;
            case 58:
                if (!I && Z === 0 && D === 0) I = d_B(A.substring(F, Q - 1).trim()), G = Q;
                break;
            case 59:
                if (I && G > 0 && Z === 0 && D === 0) {
                    let W = A.substring(G, Q - 1).trim();
                    B.push(I, W), F = Q, G = 0, I = null
                }
                break
        }
        if (I && G) {
            let Y = A.slice(G).trim();
            B.push(I, Y)
        }
        return B
    }
    c_B.parse = PK8;

    function d_B(A) {
        return A.replace(/[a-z][A-Z]/g, (B) => {
            return B.charAt(0) + "-" + B.charAt(1)
        }).toLowerCase()
    }
    c_B.hyphenate = d_B
});