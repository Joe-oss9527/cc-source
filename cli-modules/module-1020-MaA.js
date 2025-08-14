var MaA = E((YW5, LaA) => {
    var D54 = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends"],
        G54 = ["true", "false", "null", "undefined", "NaN", "Infinity"],
        F54 = ["Intl", "DataView", "Number", "Math", "Date", "String", "RegExp", "Object", "Function", "Boolean", "Error", "Symbol", "Set", "Map", "WeakSet", "WeakMap", "Proxy", "Reflect", "JSON", "Promise", "Float64Array", "Int16Array", "Int32Array", "Int8Array", "Uint16Array", "Uint32Array", "Float32Array", "Array", "Uint8Array", "Uint8ClampedArray", "ArrayBuffer", "BigInt64Array", "BigUint64Array", "BigInt"],
        I54 = ["EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
        Y54 = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
        W54 = ["arguments", "this", "super", "console", "window", "document", "localStorage", "module", "global"],
        J54 = [].concat(Y54, W54, F54, I54);

    function X54(A) {
        let B = ["npm", "print"],
            Q = ["yes", "no", "on", "off", "it", "that", "void"],
            Z = ["then", "unless", "until", "loop", "of", "by", "when", "and", "or", "is", "isnt", "not", "it", "that", "otherwise", "from", "to", "til", "fallthrough", "case", "enum", "native", "list", "map", "__hasProp", "__extends", "__slice", "__bind", "__indexOf"],
            D = {
                keyword: D54.concat(Z),
                literal: G54.concat(Q),
                built_in: J54.concat(B)
            },
            G = "[A-Za-z$_](?:-[0-9A-Za-z$_]|[0-9A-Za-z$_])*",
            F = A.inherit(A.TITLE_MODE, {
                begin: "[A-Za-z$_](?:-[0-9A-Za-z$_]|[0-9A-Za-z$_])*"
            }),
            I = {
                className: "subst",
                begin: /#\{/,
                end: /\}/,
                keywords: D
            },
            Y = {
                className: "subst",
                begin: /#[A-Za-z$_]/,
                end: /(?:-[0-9A-Za-z$_]|[0-9A-Za-z$_])*/,
                keywords: D
            },
            W = [A.BINARY_NUMBER_MODE, {
                className: "number",
                begin: "(\\b0[xX][a-fA-F0-9_]+)|(\\b\\d(\\d|_\\d)*(\\.(\\d(\\d|_\\d)*)?)?(_*[eE]([-+]\\d(_\\d|\\d)*)?)?[_a-z]*)",
                relevance: 0,
                starts: {
                    end: "(\\s*/)?",
                    relevance: 0
                }
            }, {
                className: "string",
                variants: [{
                    begin: /'''/,
                    end: /'''/,
                    contains: [A.BACKSLASH_ESCAPE]
                }, {
                    begin: /'/,
                    end: /'/,
                    contains: [A.BACKSLASH_ESCAPE]
                }, {
                    begin: /"""/,
                    end: /"""/,
                    contains: [A.BACKSLASH_ESCAPE, I, Y]
                }, {
                    begin: /"/,
                    end: /"/,
                    contains: [A.BACKSLASH_ESCAPE, I, Y]
                }, {
                    begin: /\\/,
                    end: /(\s|$)/,
                    excludeEnd: !0
                }]
            }, {
                className: "regexp",
                variants: [{
                    begin: "//",
                    end: "//[gim]*",
                    contains: [I, A.HASH_COMMENT_MODE]
                }, {
                    begin: /\/(?![ *])(\\.|[^\\\n])*?\/[gim]*(?=\W)/
                }]
            }, {
                begin: "@[A-Za-z$_](?:-[0-9A-Za-z$_]|[0-9A-Za-z$_])*"
            }, {
                begin: "``",
                end: "``",
                excludeBegin: !0,
                excludeEnd: !0,
                subLanguage: "javascript"
            }];
        I.contains = W;
        let J = {
                className: "params",
                begin: "\\(",
                returnBegin: !0,
                contains: [{
                    begin: /\(/,
                    end: /\)/,
                    keywords: D,
                    contains: ["self"].concat(W)
                }]
            },
            X = {
                begin: "(#=>|=>|\\|>>|-?->|!->)"
            };
        return {
            name: "LiveScript",
            aliases: ["ls"],
            keywords: D,
            illegal: /\/\*/,
            contains: W.concat([A.COMMENT("\\/\\*", "\\*\\/"), A.HASH_COMMENT_MODE, X, {
                className: "function",
                contains: [F, J],
                returnBegin: !0,
                variants: [{
                    begin: "([A-Za-z$_](?:-[0-9A-Za-z$_]|[0-9A-Za-z$_])*\\s*(?:=|:=)\\s*)?(\\(.*\\)\\s*)?\\B->\\*?",
                    end: "->\\*?"
                }, {
                    begin: "([A-Za-z$_](?:-[0-9A-Za-z$_]|[0-9A-Za-z$_])*\\s*(?:=|:=)\\s*)?!?(\\(.*\\)\\s*)?\\B[-~]{1,2}>\\*?",
                    end: "[-~]{1,2}>\\*?"
                }, {
                    begin: "([A-Za-z$_](?:-[0-9A-Za-z$_]|[0-9A-Za-z$_])*\\s*(?:=|:=)\\s*)?(\\(.*\\)\\s*)?\\B!?[-~]{1,2}>\\*?",
                    end: "!?[-~]{1,2}>\\*?"
                }]
            }, {
                className: "class",
                beginKeywords: "class",
                end: "$",
                illegal: /[:="\[\]]/,
                contains: [{
                    beginKeywords: "extends",
                    endsWithParent: !0,
                    illegal: /[:="\[\]]/,
                    contains: [F]
                }, F]
            }, {
                begin: "[A-Za-z$_](?:-[0-9A-Za-z$_]|[0-9A-Za-z$_])*:",
                end: ":",
                returnBegin: !0,
                returnEnd: !0,
                relevance: 0
            }])
        }
    }
    LaA.exports = X54
});