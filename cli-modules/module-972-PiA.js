var PiA = E((CY5, TiA) => {
    function R64(A) {
        let B = A.COMMENT(/\(\*/, /\*\)/),
            Q = {
                className: "attribute",
                begin: /^[ ]*[a-zA-Z]+([\s_-]+[a-zA-Z]+)*/
            },
            D = {
                begin: /=/,
                end: /[.;]/,
                contains: [B, {
                    className: "meta",
                    begin: /\?.*\?/
                }, {
                    className: "string",
                    variants: [A.APOS_STRING_MODE, A.QUOTE_STRING_MODE, {
                        begin: "`",
                        end: "`"
                    }]
                }]
            };
        return {
            name: "Extended Backus-Naur Form",
            illegal: /\S/,
            contains: [B, Q, D]
        }
    }
    TiA.exports = R64
});