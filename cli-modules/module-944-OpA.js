var OpA = E((uI5, RpA) => {
    function y44(A) {
        let B = "div mod in and or not xor asserterror begin case do downto else end exit for if of repeat then to until while with var",
            Q = "false true",
            Z = [A.C_LINE_COMMENT_MODE, A.COMMENT(/\{/, /\}/, {
                relevance: 0
            }), A.COMMENT(/\(\*/, /\*\)/, {
                relevance: 10
            })],
            D = {
                className: "string",
                begin: /'/,
                end: /'/,
                contains: [{
                    begin: /''/
                }]
            },
            G = {
                className: "string",
                begin: /(#\d+)+/
            },
            F = {
                className: "number",
                begin: "\\b\\d+(\\.\\d+)?(DT|D|T)",
                relevance: 0
            },
            I = {
                className: "string",
                begin: '"',
                end: '"'
            },
            Y = {
                className: "function",
                beginKeywords: "procedure",
                end: /[:;]/,
                keywords: "procedure|10",
                contains: [A.TITLE_MODE, {
                    className: "params",
                    begin: /\(/,
                    end: /\)/,
                    keywords: B,
                    contains: [D, G]
                }].concat(Z)
            },
            W = {
                className: "class",
                begin: "OBJECT (Table|Form|Report|Dataport|Codeunit|XMLport|MenuSuite|Page|Query) (\\d+) ([^\\r\\n]+)",
                returnBegin: !0,
                contains: [A.TITLE_MODE, Y]
            };
        return {
            name: "C/AL",
            case_insensitive: !0,
            keywords: {
                keyword: B,
                literal: "false true"
            },
            illegal: /\/\*/,
            contains: [D, G, F, I, A.NUMBER_MODE, W, Y]
        }
    }
    RpA.exports = y44
});