var RlA = E((zI5, MlA) => {
    function mQ4(A) {
        if (!A) return null;
        if (typeof A === "string") return A;
        return A.source
    }

    function dQ4(...A) {
        return A.map((Q) => mQ4(Q)).join("")
    }

    function cQ4(A) {
        let B = {
                ruleDeclaration: /^[a-zA-Z][a-zA-Z0-9-]*/,
                unexpectedChars: /[!@#$^&',?+~`|:]/
            },
            Q = ["ALPHA", "BIT", "CHAR", "CR", "CRLF", "CTL", "DIGIT", "DQUOTE", "HEXDIG", "HTAB", "LF", "LWSP", "OCTET", "SP", "VCHAR", "WSP"],
            Z = A.COMMENT(/;/, /$/),
            D = {
                className: "symbol",
                begin: /%b[0-1]+(-[0-1]+|(\.[0-1]+)+){0,1}/
            },
            G = {
                className: "symbol",
                begin: /%d[0-9]+(-[0-9]+|(\.[0-9]+)+){0,1}/
            },
            F = {
                className: "symbol",
                begin: /%x[0-9A-F]+(-[0-9A-F]+|(\.[0-9A-F]+)+){0,1}/
            },
            I = {
                className: "symbol",
                begin: /%[si]/
            },
            Y = {
                className: "attribute",
                begin: dQ4(B.ruleDeclaration, /(?=\s*=)/)
            };
        return {
            name: "Augmented Backus-Naur Form",
            illegal: B.unexpectedChars,
            keywords: Q,
            contains: [Y, Z, D, G, F, I, A.QUOTE_STRING_MODE, A.NUMBER_MODE]
        }
    }
    MlA.exports = cQ4
});