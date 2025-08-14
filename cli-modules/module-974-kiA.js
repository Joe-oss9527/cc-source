var kiA = E((zY5, yiA) => {
    function T64(A) {
        let B = {
                variants: [A.COMMENT("--", "$"), A.COMMENT(/\{-/, /-\}/, {
                    contains: ["self"]
                })]
            },
            Q = {
                className: "type",
                begin: "\\b[A-Z][\\w']*",
                relevance: 0
            },
            Z = {
                begin: "\\(",
                end: "\\)",
                illegal: '"',
                contains: [{
                    className: "type",
                    begin: "\\b[A-Z][\\w]*(\\((\\.\\.|,|\\w+)\\))?"
                }, B]
            },
            D = {
                begin: /\{/,
                end: /\}/,
                contains: Z.contains
            },
            G = {
                className: "string",
                begin: "'\\\\?.",
                end: "'",
                illegal: "."
            };
        return {
            name: "Elm",
            keywords: "let in if then else case of where module import exposing type alias as infix infixl infixr port effect command subscription",
            contains: [{
                beginKeywords: "port effect module",
                end: "exposing",
                keywords: "port effect module where command subscription exposing",
                contains: [Z, B],
                illegal: "\\W\\.|;"
            }, {
                begin: "import",
                end: "$",
                keywords: "import as exposing",
                contains: [Z, B],
                illegal: "\\W\\.|;"
            }, {
                begin: "type",
                end: "$",
                keywords: "type alias",
                contains: [Q, Z, D, B]
            }, {
                beginKeywords: "infix infixl infixr",
                end: "$",
                contains: [A.C_NUMBER_MODE, B]
            }, {
                begin: "port",
                end: "$",
                keywords: "port",
                contains: [B]
            }, G, A.QUOTE_STRING_MODE, A.C_NUMBER_MODE, Q, A.inherit(A.TITLE_MODE, {
                begin: "^[_a-z][\\w']*"
            }), B, {
                begin: "->|<-"
            }],
            illegal: /;/
        }
    }
    yiA.exports = T64
});