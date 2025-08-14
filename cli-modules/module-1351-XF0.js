var XF0 = E((bR5, HL2) => {
    var {
        tokenChars: n51
    } = bo();

    function nL(A, B, Q) {
        if (A[B] === void 0) A[B] = [Q];
        else A[B].push(Q)
    }

    function en4(A) {
        let B = Object.create(null),
            Q = Object.create(null),
            Z = !1,
            D = !1,
            G = !1,
            F, I, Y = -1,
            W = -1,
            J = -1,
            X = 0;
        for (; X < A.length; X++)
            if (W = A.charCodeAt(X), F === void 0)
                if (J === -1 && n51[W] === 1) {
                    if (Y === -1) Y = X
                } else if (X !== 0 && (W === 32 || W === 9)) {
            if (J === -1 && Y !== -1) J = X
        } else if (W === 59 || W === 44) {
            if (Y === -1) throw new SyntaxError(`Unexpected character at index ${X}`);
            if (J === -1) J = X;
            let K = A.slice(Y, J);
            if (W === 44) nL(B, K, Q), Q = Object.create(null);
            else F = K;
            Y = J = -1
        } else throw new SyntaxError(`Unexpected character at index ${X}`);
        else if (I === void 0)
            if (J === -1 && n51[W] === 1) {
                if (Y === -1) Y = X
            } else if (W === 32 || W === 9) {
            if (J === -1 && Y !== -1) J = X
        } else if (W === 59 || W === 44) {
            if (Y === -1) throw new SyntaxError(`Unexpected character at index ${X}`);
            if (J === -1) J = X;
            if (nL(Q, A.slice(Y, J), !0), W === 44) nL(B, F, Q), Q = Object.create(null), F = void 0;
            Y = J = -1
        } else if (W === 61 && Y !== -1 && J === -1) I = A.slice(Y, X), Y = J = -1;
        else throw new SyntaxError(`Unexpected character at index ${X}`);
        else if (D) {
            if (n51[W] !== 1) throw new SyntaxError(`Unexpected character at index ${X}`);
            if (Y === -1) Y = X;
            else if (!Z) Z = !0;
            D = !1
        } else if (G)
            if (n51[W] === 1) {
                if (Y === -1) Y = X
            } else if (W === 34 && Y !== -1) G = !1, J = X;
        else if (W === 92) D = !0;
        else throw new SyntaxError(`Unexpected character at index ${X}`);
        else if (W === 34 && A.charCodeAt(X - 1) === 61) G = !0;
        else if (J === -1 && n51[W] === 1) {
            if (Y === -1) Y = X
        } else if (Y !== -1 && (W === 32 || W === 9)) {
            if (J === -1) J = X
        } else if (W === 59 || W === 44) {
            if (Y === -1) throw new SyntaxError(`Unexpected character at index ${X}`);
            if (J === -1) J = X;
            let K = A.slice(Y, J);
            if (Z) K = K.replace(/\\/g, ""), Z = !1;
            if (nL(Q, I, K), W === 44) nL(B, F, Q), Q = Object.create(null), F = void 0;
            I = void 0, Y = J = -1
        } else throw new SyntaxError(`Unexpected character at index ${X}`);
        if (Y === -1 || G || W === 32 || W === 9) throw new SyntaxError("Unexpected end of input");
        if (J === -1) J = X;
        let V = A.slice(Y, J);
        if (F === void 0) nL(B, V, Q);
        else {
            if (I === void 0) nL(Q, V, !0);
            else if (Z) nL(Q, I, V.replace(/\\/g, ""));
            else nL(Q, I, V);
            nL(B, F, Q)
        }
        return B
    }

    function Aa4(A) {
        return Object.keys(A).map((B) => {
            let Q = A[B];
            if (!Array.isArray(Q)) Q = [Q];
            return Q.map((Z) => {
                return [B].concat(Object.keys(Z).map((D) => {
                    let G = Z[D];
                    if (!Array.isArray(G)) G = [G];
                    return G.map((F) => F === !0 ? D : `${D}=${F}`).join("; ")
                })).join("; ")
            }).join(", ")
        }).join(", ")
    }
    HL2.exports = {
        format: Aa4,
        parse: en4
    }
});