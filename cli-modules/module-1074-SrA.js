var SrA = E((YJ5, PrA) => {
    function $34(A) {
        let B = {
                className: "meta",
                begin: "@[A-Za-z]+"
            },
            Q = {
                className: "subst",
                variants: [{
                    begin: "\\$[A-Za-z0-9_]+"
                }, {
                    begin: /\$\{/,
                    end: /\}/
                }]
            },
            Z = {
                className: "string",
                variants: [{
                    begin: '"""',
                    end: '"""'
                }, {
                    begin: '"',
                    end: '"',
                    illegal: "\\n",
                    contains: [A.BACKSLASH_ESCAPE]
                }, {
                    begin: '[a-z]+"',
                    end: '"',
                    illegal: "\\n",
                    contains: [A.BACKSLASH_ESCAPE, Q]
                }, {
                    className: "string",
                    begin: '[a-z]+"""',
                    end: '"""',
                    contains: [Q],
                    relevance: 10
                }]
            },
            D = {
                className: "symbol",
                begin: "'\\w[\\w\\d_]*(?!')"
            },
            G = {
                className: "type",
                begin: "\\b[A-Z][A-Za-z0-9_]*",
                relevance: 0
            },
            F = {
                className: "title",
                begin: /[^0-9\n\t "'(),.`{}\[\]:;][^\n\t "'(),.`{}\[\]:;]+|[^0-9\n\t "'(),.`{}\[\]:;=]/,
                relevance: 0
            },
            I = {
                className: "class",
                beginKeywords: "class object trait type",
                end: /[:={\[\n;]/,
                excludeEnd: !0,
                contains: [A.C_LINE_COMMENT_MODE, A.C_BLOCK_COMMENT_MODE, {
                    beginKeywords: "extends with",
                    relevance: 10
                }, {
                    begin: /\[/,
                    end: /\]/,
                    excludeBegin: !0,
                    excludeEnd: !0,
                    relevance: 0,
                    contains: [G]
                }, {
                    className: "params",
                    begin: /\(/,
                    end: /\)/,
                    excludeBegin: !0,
                    excludeEnd: !0,
                    relevance: 0,
                    contains: [G]
                }, F]
            },
            Y = {
                className: "function",
                beginKeywords: "def",
                end: /[:={\[(\n;]/,
                excludeEnd: !0,
                contains: [F]
            };
        return {
            name: "Scala",
            keywords: {
                literal: "true false null",
                keyword: "type yield lazy override def with val var sealed abstract private trait object if forSome for while throw finally protected extends import final return else break new catch super class case package default try this match continue throws implicit"
            },
            contains: [A.C_LINE_COMMENT_MODE, A.C_BLOCK_COMMENT_MODE, Z, D, G, Y, I, A.C_NUMBER_MODE, B]
        }
    }
    PrA.exports = $34
});