var $3B = E((ke5, w3B) => {
    w3B.exports = function A(B, Q, Z) {
        var D = " ",
            G = B.schema[Q],
            F = B.errSchemaPath + "/" + Q,
            I = !B.opts.allErrors,
            Y = B.util.toQuotedString(G);
        if (B.opts.$comment === !0) D += " console.log(" + Y + ");";
        else if (typeof B.opts.$comment == "function") D += " self._opts.$comment(" + Y + ", " + B.util.toQuotedString(F) + ", validate.root.schema);";
        return D
    }
});