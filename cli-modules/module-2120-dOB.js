var dOB = E((SG3, mOB) => {
    var nZ8 = (A, B, Q) => {
            let Z = A.indexOf(B);
            if (Z === -1) return A;
            let D = B.length,
                G = 0,
                F = "";
            do F += A.substr(G, Z - G) + B + Q, G = Z + D, Z = A.indexOf(B, G); while (Z !== -1);
            return F += A.substr(G), F
        },
        aZ8 = (A, B, Q, Z) => {
            let D = 0,
                G = "";
            do {
                let F = A[Z - 1] === "\r";
                G += A.substr(D, (F ? Z - 1 : Z) - D) + B + (F ? `\r
` : `
`) + Q, D = Z + 1, Z = A.indexOf(`
`, D)
            } while (Z !== -1);
            return G += A.substr(D), G
        };
    mOB.exports = {
        stringReplaceAll: nZ8,
        stringEncaseCRLFWithFirstIndex: aZ8
    }
});