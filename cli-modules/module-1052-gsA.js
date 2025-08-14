var gsA = E((uW5, hsA) => {
    function p54(A) {
        let B = {
                keyword: "actor addressof and as be break class compile_error compile_intrinsic consume continue delegate digestof do else elseif embed end error for fun if ifdef in interface is isnt lambda let match new not object or primitive recover repeat return struct then trait try type until use var where while with xor",
                meta: "iso val tag trn box ref",
                literal: "this false true"
            },
            Q = {
                className: "string",
                begin: '"""',
                end: '"""',
                relevance: 10
            },
            Z = {
                className: "string",
                begin: '"',
                end: '"',
                contains: [A.BACKSLASH_ESCAPE]
            },
            D = {
                className: "string",
                begin: "'",
                end: "'",
                contains: [A.BACKSLASH_ESCAPE],
                relevance: 0
            },
            G = {
                className: "type",
                begin: "\\b_?[A-Z][\\w]*",
                relevance: 0
            },
            F = {
                begin: A.IDENT_RE + "'",
                relevance: 0
            };
        return {
            name: "Pony",
            keywords: B,
            contains: [G, Q, Z, D, F, {
                className: "number",
                begin: "(-?)(\\b0[xX][a-fA-F0-9]+|\\b0[bB][01]+|(\\b\\d+(_\\d+)?(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)",
                relevance: 0
            }, A.C_LINE_COMMENT_MODE, A.C_BLOCK_COMMENT_MODE]
        }
    }
    hsA.exports = p54
});