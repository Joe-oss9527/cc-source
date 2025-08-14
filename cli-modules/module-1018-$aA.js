var $aA = E((FW5, waA) => {
    function Q54(A) {
        var B = "[a-zA-Z_\\-+\\*\\/<=>&#][a-zA-Z0-9_\\-+*\\/<=>&#!]*",
            Q = "\\|[^]*?\\|",
            Z = "(-|\\+)?\\d+(\\.\\d+|\\/\\d+)?((d|e|f|l|s|D|E|F|L|S)(\\+|-)?\\d+)?",
            D = {
                className: "literal",
                begin: "\\b(t{1}|nil)\\b"
            },
            G = {
                className: "number",
                variants: [{
                    begin: Z,
                    relevance: 0
                }, {
                    begin: "#(b|B)[0-1]+(/[0-1]+)?"
                }, {
                    begin: "#(o|O)[0-7]+(/[0-7]+)?"
                }, {
                    begin: "#(x|X)[0-9a-fA-F]+(/[0-9a-fA-F]+)?"
                }, {
                    begin: "#(c|C)\\(" + Z + " +" + Z,
                    end: "\\)"
                }]
            },
            F = A.inherit(A.QUOTE_STRING_MODE, {
                illegal: null
            }),
            I = A.COMMENT(";", "$", {
                relevance: 0
            }),
            Y = {
                begin: "\\*",
                end: "\\*"
            },
            W = {
                className: "symbol",
                begin: "[:&]" + B
            },
            J = {
                begin: B,
                relevance: 0
            },
            X = {
                begin: Q
            },
            V = {
                begin: "\\(",
                end: "\\)",
                contains: ["self", D, F, G, J]
            },
            K = {
                contains: [G, F, Y, W, V, J],
                variants: [{
                    begin: "['`]\\(",
                    end: "\\)"
                }, {
                    begin: "\\(quote ",
                    end: "\\)",
                    keywords: {
                        name: "quote"
                    }
                }, {
                    begin: "'" + Q
                }]
            },
            C = {
                variants: [{
                    begin: "'" + B
                }, {
                    begin: "#'" + B + "(::" + B + ")*"
                }]
            },
            H = {
                begin: "\\(\\s*",
                end: "\\)"
            },
            z = {
                endsWithParent: !0,
                relevance: 0
            };
        return H.contains = [{
            className: "name",
            variants: [{
                begin: B,
                relevance: 0
            }, {
                begin: Q
            }]
        }, z], z.contains = [K, C, H, D, G, F, I, Y, W, X, J], {
            name: "Lisp",
            illegal: /\S/,
            contains: [G, A.SHEBANG(), D, F, I, K, C, H, J]
        }
    }
    waA.exports = Q54
});