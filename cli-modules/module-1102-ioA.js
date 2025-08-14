var ioA = E((bJ5, poA) => {
    function N74(A) {
        return {
            name: "VBScript in HTML",
            subLanguage: "xml",
            contains: [{
                begin: "<%",
                end: "%>",
                subLanguage: "vbscript"
            }]
        }
    }
    poA.exports = N74
});