var nOB = E((jG3, iOB) => {
    var sZ8 = /(?:\\(u(?:[a-f\d]{4}|\{[a-f\d]{1,6}\})|x[a-f\d]{2}|.))|(?:\{(~)?(\w+(?:\([^)]*\))?(?:\.\w+(?:\([^)]*\))?)*)(?:[ \t]|(?=\r?\n)))|(\})|((?:.|[\r\n\f])+?)/gi,
        cOB = /(?:^|\.)(\w+)(?:\(([^)]*)\))?/g,
        rZ8 = /^(['"])((?:\\.|(?!\1)[^\\])*)\1$/,
        oZ8 = /\\(u(?:[a-f\d]{4}|{[a-f\d]{1,6}})|x[a-f\d]{2}|.)|([^\\])/gi,
        tZ8 = new Map([
            ["n", `
`],
            ["r", "\r"],
            ["t", "\t"],
            ["b", "\b"],
            ["f", "\f"],
            ["v", "\v"],
            ["0", "\x00"],
            ["\\", "\\"],
            ["e", "\x1B"],
            ["a", "\x07"]
        ]);

    function pOB(A) {
        let B = A[0] === "u",
            Q = A[1] === "{";
        if (B && !Q && A.length === 5 || A[0] === "x" && A.length === 3) return String.fromCharCode(parseInt(A.slice(1), 16));
        if (B && Q) return String.fromCodePoint(parseInt(A.slice(2, -1), 16));
        return tZ8.get(A) || A
    }

    function eZ8(A, B) {
        let Q = [],
            Z = B.trim().split(/\s*,\s*/g),
            D;
        for (let G of Z) {
            let F = Number(G);
            if (!Number.isNaN(F)) Q.push(F);
            else if (D = G.match(rZ8)) Q.push(D[2].replace(oZ8, (I, Y, W) => Y ? pOB(Y) : W));
            else throw new Error(`Invalid Chalk template style argument: ${G} (in style '${A}')`)
        }
        return Q
    }

    function AD8(A) {
        cOB.lastIndex = 0;
        let B = [],
            Q;
        while ((Q = cOB.exec(A)) !== null) {
            let Z = Q[1];
            if (Q[2]) {
                let D = eZ8(Z, Q[2]);
                B.push([Z].concat(D))
            } else B.push([Z])
        }
        return B
    }

    function lOB(A, B) {
        let Q = {};
        for (let D of B)
            for (let G of D.styles) Q[G[0]] = D.inverse ? null : G.slice(1);
        let Z = A;
        for (let [D, G] of Object.entries(Q)) {
            if (!Array.isArray(G)) continue;
            if (!(D in Z)) throw new Error(`Unknown Chalk style: ${D}`);
            Z = G.length > 0 ? Z[D](...G) : Z[D]
        }
        return Z
    }
    iOB.exports = (A, B) => {
        let Q = [],
            Z = [],
            D = [];
        if (B.replace(sZ8, (G, F, I, Y, W, J) => {
                if (F) D.push(pOB(F));
                else if (Y) {
                    let X = D.join("");
                    D = [], Z.push(Q.length === 0 ? X : lOB(A, Q)(X)), Q.push({
                        inverse: I,
                        styles: AD8(Y)
                    })
                } else if (W) {
                    if (Q.length === 0) throw new Error("Found extraneous } in Chalk template literal");
                    Z.push(lOB(A, Q)(D.join(""))), D = [], Q.pop()
                } else D.push(J)
            }), Z.push(D.join("")), Q.length > 0) {
            let G = `Chalk template literal is missing ${Q.length} closing bracket${Q.length===1?"":"s"} (\`}\`)`;
            throw new Error(G)
        }
        return Z.join("")
    }
});