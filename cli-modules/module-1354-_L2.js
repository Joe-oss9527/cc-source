var _L2 = E((dR5, kL2) => {
    var {
        tokenChars: ya4
    } = bo();

    function ka4(A) {
        let B = new Set,
            Q = -1,
            Z = -1,
            D = 0;
        for (D; D < A.length; D++) {
            let F = A.charCodeAt(D);
            if (Z === -1 && ya4[F] === 1) {
                if (Q === -1) Q = D
            } else if (D !== 0 && (F === 32 || F === 9)) {
                if (Z === -1 && Q !== -1) Z = D
            } else if (F === 44) {
                if (Q === -1) throw new SyntaxError(`Unexpected character at index ${D}`);
                if (Z === -1) Z = D;
                let I = A.slice(Q, Z);
                if (B.has(I)) throw new SyntaxError(`The "${I}" subprotocol is duplicated`);
                B.add(I), Q = Z = -1
            } else throw new SyntaxError(`Unexpected character at index ${D}`)
        }
        if (Q === -1 || Z !== -1) throw new SyntaxError("Unexpected end of input");
        let G = A.slice(Q, D);
        if (B.has(G)) throw new SyntaxError(`The "${G}" subprotocol is duplicated`);
        return B.add(G), B
    }
    kL2.exports = {
        parse: ka4
    }
});