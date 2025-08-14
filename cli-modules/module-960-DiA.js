var DiA = E((QY5, ZiA) => {
    function X64(A) {
        let B = {
                $pattern: A.UNDERSCORE_IDENT_RE,
                keyword: "abstract alias align asm assert auto body break byte case cast catch class const continue debug default delete deprecated do else enum export extern final finally for foreach foreach_reverse|10 goto if immutable import in inout int interface invariant is lazy macro mixin module new nothrow out override package pragma private protected public pure ref return scope shared static struct super switch synchronized template this throw try typedef typeid typeof union unittest version void volatile while with __FILE__ __LINE__ __gshared|10 __thread __traits __DATE__ __EOF__ __TIME__ __TIMESTAMP__ __VENDOR__ __VERSION__",
                built_in: "bool cdouble cent cfloat char creal dchar delegate double dstring float function idouble ifloat ireal long real short string ubyte ucent uint ulong ushort wchar wstring",
                literal: "false null true"
            },
            Q = "(0|[1-9][\\d_]*)",
            Z = "(0|[1-9][\\d_]*|\\d[\\d_]*|[\\d_]+?\\d)",
            D = "0[bB][01_]+",
            G = "([\\da-fA-F][\\da-fA-F_]*|_[\\da-fA-F][\\da-fA-F_]*)",
            F = "0[xX]([\\da-fA-F][\\da-fA-F_]*|_[\\da-fA-F][\\da-fA-F_]*)",
            I = "([eE][+-]?(0|[1-9][\\d_]*|\\d[\\d_]*|[\\d_]+?\\d))",
            Y = "((0|[1-9][\\d_]*|\\d[\\d_]*|[\\d_]+?\\d)(\\.\\d*|" + I + ")|\\d+\\.(0|[1-9][\\d_]*|\\d[\\d_]*|[\\d_]+?\\d)|\\.(0|[1-9][\\d_]*)" + I + "?)",
            W = "(0[xX](([\\da-fA-F][\\da-fA-F_]*|_[\\da-fA-F][\\da-fA-F_]*)\\.([\\da-fA-F][\\da-fA-F_]*|_[\\da-fA-F][\\da-fA-F_]*)|\\.?([\\da-fA-F][\\da-fA-F_]*|_[\\da-fA-F][\\da-fA-F_]*))[pP][+-]?(0|[1-9][\\d_]*|\\d[\\d_]*|[\\d_]+?\\d))",
            J = "((0|[1-9][\\d_]*)|0[bB][01_]+|" + F + ")",
            X = "(" + W + "|" + Y + ")",
            V = `\\\\(['"\\?\\\\abfnrtv]|u[\\dA-Fa-f]{4}|[0-7]{1,3}|x[\\dA-Fa-f]{2}|U[\\dA-Fa-f]{8})|&[a-zA-Z\\d]{2,};`,
            K = {
                className: "number",
                begin: "\\b" + J + "(L|u|U|Lu|LU|uL|UL)?",
                relevance: 0
            },
            C = {
                className: "number",
                begin: "\\b(" + X + "([fF]|L|i|[fF]i|Li)?|" + J + "(i|[fF]i|Li))",
                relevance: 0
            },
            H = {
                className: "string",
                begin: "'(" + V + "|.)",
                end: "'",
                illegal: "."
            },
            $ = {
                className: "string",
                begin: '"',
                contains: [{
                    begin: V,
                    relevance: 0
                }],
                end: '"[cwd]?'
            },
            L = {
                className: "string",
                begin: '[rq]"',
                end: '"[cwd]?',
                relevance: 5
            },
            N = {
                className: "string",
                begin: "`",
                end: "`[cwd]?"
            },
            R = {
                className: "string",
                begin: 'x"[\\da-fA-F\\s\\n\\r]*"[cwd]?',
                relevance: 10
            },
            O = {
                className: "string",
                begin: 'q"\\{',
                end: '\\}"'
            },
            P = {
                className: "meta",
                begin: "^#!",
                end: "$",
                relevance: 5
            },
            j = {
                className: "meta",
                begin: "#(line)",
                end: "$",
                relevance: 5
            },
            b = {
                className: "keyword",
                begin: "@[a-zA-Z_][a-zA-Z_\\d]*"
            },
            y = A.COMMENT("\\/\\+", "\\+\\/", {
                contains: ["self"],
                relevance: 10
            });
        return {
            name: "D",
            keywords: B,
            contains: [A.C_LINE_COMMENT_MODE, A.C_BLOCK_COMMENT_MODE, y, R, $, L, N, O, C, K, H, P, j, b]
        }
    }
    ZiA.exports = X64
});