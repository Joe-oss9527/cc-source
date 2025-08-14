var giA = E((wY5, hiA) => {
    function k64(A) {
        if (!A) return null;
        if (typeof A === "string") return A;
        return A.source
    }

    function _64(...A) {
        return A.map((Q) => k64(Q)).join("")
    }

    function x64(A) {
        return {
            name: "Erlang REPL",
            keywords: {
                built_in: "spawn spawn_link self",
                keyword: "after and andalso|10 band begin bnot bor bsl bsr bxor case catch cond div end fun if let not of or orelse|10 query receive rem try when xor"
            },
            contains: [{
                className: "meta",
                begin: "^[0-9]+> ",
                relevance: 10
            }, A.COMMENT("%", "$"), {
                className: "number",
                begin: "\\b(\\d+(_\\d+)*#[a-fA-F0-9]+(_[a-fA-F0-9]+)*|\\d+(_\\d+)*(\\.\\d+(_\\d+)*)?([eE][-+]?\\d+)?)",
                relevance: 0
            }, A.APOS_STRING_MODE, A.QUOTE_STRING_MODE, {
                begin: _64(/\?(::)?/, /([A-Z]\w*)/, /((::)[A-Z]\w*)*/)
            }, {
                begin: "->"
            }, {
                begin: "ok"
            }, {
                begin: "!"
            }, {
                begin: "(\\b[a-z'][a-zA-Z0-9_']*:[a-z'][a-zA-Z0-9_']*)|(\\b[a-z'][a-zA-Z0-9_']*)",
                relevance: 0
            }, {
                begin: "[A-Z][a-zA-Z0-9_']*",
                relevance: 0
            }]
        }
    }
    hiA.exports = x64
});