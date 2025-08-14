var fiA = E((UY5, biA) => {
    function y64(A) {
        return {
            name: "ERB",
            subLanguage: "xml",
            contains: [A.COMMENT("<%#", "%>"), {
                begin: "<%[%=-]?",
                end: "[%-]?%>",
                subLanguage: "ruby",
                excludeBegin: !0,
                excludeEnd: !0
            }]
        }
    }
    biA.exports = y64
});