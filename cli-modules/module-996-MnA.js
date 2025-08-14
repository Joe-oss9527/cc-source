var MnA = E((hY5, LnA) => {
    function Y84(A) {
        let B = {
                variants: [A.COMMENT("--", "$"), A.COMMENT(/\{-/, /-\}/, {
                    contains: ["self"]
                })]
            },
            Q = {
                className: "meta",
                begin: /\{-#/,
                end: /#-\}/
            },
            Z = {
                className: "meta",
                begin: "^#",
                end: "$"
            },
            D = {
                className: "type",
                begin: "\\b[A-Z][\\w']*",
                relevance: 0
            },
            G = {
                begin: "\\(",
                end: "\\)",
                illegal: '"',
                contains: [Q, Z, {
                    className: "type",
                    begin: "\\b[A-Z][\\w]*(\\((\\.\\.|,|\\w+)\\))?"
                }, A.inherit(A.TITLE_MODE, {
                    begin: "[_a-z][\\w']*"
                }), B]
            },
            F = {
                begin: /\{/,
                end: /\}/,
                contains: G.contains
            };
        return {
            name: "Haskell",
            aliases: ["hs"],
            keywords: "let in if then else case of where do module import hiding qualified type data newtype deriving class instance as default infix infixl infixr foreign export ccall stdcall cplusplus jvm dotnet safe unsafe family forall mdo proc rec",
            contains: [{
                beginKeywords: "module",
                end: "where",
                keywords: "module where",
                contains: [G, B],
                illegal: "\\W\\.|;"
            }, {
                begin: "\\bimport\\b",
                end: "$",
                keywords: "import qualified as hiding",
                contains: [G, B],
                illegal: "\\W\\.|;"
            }, {
                className: "class",
                begin: "^(\\s*)?(class|instance)\\b",
                end: "where",
                keywords: "class family instance where",
                contains: [D, G, B]
            }, {
                className: "class",
                begin: "\\b(data|(new)?type)\\b",
                end: "$",
                keywords: "data family type newtype deriving",
                contains: [Q, D, G, F, B]
            }, {
                beginKeywords: "default",
                end: "$",
                contains: [D, G, B]
            }, {
                beginKeywords: "infix infixl infixr",
                end: "$",
                contains: [A.C_NUMBER_MODE, B]
            }, {
                begin: "\\bforeign\\b",
                end: "$",
                keywords: "foreign import export ccall stdcall cplusplus jvm dotnet safe unsafe",
                contains: [D, A.QUOTE_STRING_MODE, B]
            }, {
                className: "meta",
                begin: "#!\\/usr\\/bin\\/env runhaskell",
                end: "$"
            }, Q, Z, A.QUOTE_STRING_MODE, A.C_NUMBER_MODE, D, A.inherit(A.TITLE_MODE, {
                begin: "^[_a-z][\\w']*"
            }), B, {
                begin: "->|<-"
            }]
        }
    }
    LnA.exports = Y84
});