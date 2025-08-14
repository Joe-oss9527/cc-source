var nsA = E((lW5, isA) => {
    function s54(A) {
        let B = {
                begin: /[a-z][A-Za-z0-9_]*/,
                relevance: 0
            },
            Q = {
                className: "symbol",
                variants: [{
                    begin: /[A-Z][a-zA-Z0-9_]*/
                }, {
                    begin: /_[A-Za-z0-9_]*/
                }],
                relevance: 0
            },
            Z = {
                begin: /\(/,
                end: /\)/,
                relevance: 0
            },
            D = {
                begin: /\[/,
                end: /\]/
            },
            G = {
                className: "comment",
                begin: /%/,
                end: /$/,
                contains: [A.PHRASAL_WORDS_MODE]
            },
            F = {
                className: "string",
                begin: /`/,
                end: /`/,
                contains: [A.BACKSLASH_ESCAPE]
            },
            I = {
                className: "string",
                begin: /0'(\\'|.)/
            },
            Y = {
                className: "string",
                begin: /0'\\s/
            },
            J = [B, Q, Z, {
                begin: /:-/
            }, D, G, A.C_BLOCK_COMMENT_MODE, A.QUOTE_STRING_MODE, A.APOS_STRING_MODE, F, I, Y, A.C_NUMBER_MODE];
        return Z.contains = J, D.contains = J, {
            name: "Prolog",
            contains: J.concat([{
                begin: /\.$/
            }])
        }
    }
    isA.exports = s54
});