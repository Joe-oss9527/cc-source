var AaA = E((oY5, enA) => {
    function g84(A) {
        let B = {
                literal: "true false null"
            },
            Q = [A.C_LINE_COMMENT_MODE, A.C_BLOCK_COMMENT_MODE],
            Z = [A.QUOTE_STRING_MODE, A.C_NUMBER_MODE],
            D = {
                end: ",",
                endsWithParent: !0,
                excludeEnd: !0,
                contains: Z,
                keywords: B
            },
            G = {
                begin: /\{/,
                end: /\}/,
                contains: [{
                    className: "attr",
                    begin: /"/,
                    end: /"/,
                    contains: [A.BACKSLASH_ESCAPE],
                    illegal: "\\n"
                }, A.inherit(D, {
                    begin: /:/
                })].concat(Q),
                illegal: "\\S"
            },
            F = {
                begin: "\\[",
                end: "\\]",
                contains: [A.inherit(D)],
                illegal: "\\S"
            };
        return Z.push(G, F), Q.forEach(function(I) {
            Z.push(I)
        }), {
            name: "JSON",
            contains: Z,
            keywords: B,
            illegal: "\\S"
        }
    }
    enA.exports = g84
});