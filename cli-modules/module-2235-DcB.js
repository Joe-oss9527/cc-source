var DcB = E((XR8) => {
    function WR8(A, B) {
        if (Math.abs(A.length - B.length) > 3) return Math.max(A.length, B.length);
        let Q = [];
        for (let Z = 0; Z <= A.length; Z++) Q[Z] = [Z];
        for (let Z = 0; Z <= B.length; Z++) Q[0][Z] = Z;
        for (let Z = 1; Z <= B.length; Z++)
            for (let D = 1; D <= A.length; D++) {
                let G = 1;
                if (A[D - 1] === B[Z - 1]) G = 0;
                else G = 1;
                if (Q[D][Z] = Math.min(Q[D - 1][Z] + 1, Q[D][Z - 1] + 1, Q[D - 1][Z - 1] + G), D > 1 && Z > 1 && A[D - 1] === B[Z - 2] && A[D - 2] === B[Z - 1]) Q[D][Z] = Math.min(Q[D][Z], Q[D - 2][Z - 2] + 1)
            }
        return Q[A.length][B.length]
    }

    function JR8(A, B) {
        if (!B || B.length === 0) return "";
        B = Array.from(new Set(B));
        let Q = A.startsWith("--");
        if (Q) A = A.slice(2), B = B.map((F) => F.slice(2));
        let Z = [],
            D = 3,
            G = 0.4;
        if (B.forEach((F) => {
                if (F.length <= 1) return;
                let I = WR8(A, F),
                    Y = Math.max(A.length, F.length);
                if ((Y - I) / Y > G) {
                    if (I < D) D = I, Z = [F];
                    else if (I === D) Z.push(F)
                }
            }), Z.sort((F, I) => F.localeCompare(I)), Q) Z = Z.map((F) => `--${F}`);
        if (Z.length > 1) return `
(Did you mean one of ${Z.join(", ")}?)`;
        if (Z.length === 1) return `
(Did you mean ${Z[0]}?)`;
        return ""
    }
    XR8.suggestSimilar = JR8
});