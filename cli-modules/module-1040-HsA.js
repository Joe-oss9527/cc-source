var HsA = E((PW5, CsA) => {
    function _54(A) {
        return {
            name: "Node REPL",
            contains: [{
                className: "meta",
                starts: {
                    end: / |$/,
                    starts: {
                        end: "$",
                        subLanguage: "javascript"
                    }
                },
                variants: [{
                    begin: /^>(?=[ ]|$)/
                }, {
                    begin: /^\.\.\.(?=[ ]|$)/
                }]
            }]
        }
    }
    CsA.exports = _54
});