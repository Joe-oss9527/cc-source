var j3B = E((fe5, S3B) => {
    S3B.exports = function A(B, Q, Z) {
        var D = " ",
            G = B.level,
            F = B.dataLevel,
            I = B.schema[Q],
            Y = B.schemaPath + B.util.getProperty(Q),
            W = B.errSchemaPath + "/" + Q,
            J = !B.opts.allErrors,
            X = "data" + (F || "");
        if (B.opts.format === !1) {
            if (J) D += " if (true) { ";
            return D
        }
        var V = B.opts.$data && I && I.$data,
            K;
        if (V) D += " var schema" + G + " = " + B.util.getData(I.$data, F, B.dataPathArr) + "; ", K = "schema" + G;
        else K = I;
        var C = B.opts.unknownFormats,
            H = Array.isArray(C);
        if (V) {
            var z = "format" + G,
                $ = "isObject" + G,
                L = "formatType" + G;
            if (D += " var " + z + " = formats[" + K + "]; var " + $ + " = typeof " + z + " == 'object' && !(" + z + " instanceof RegExp) && " + z + ".validate; var " + L + " = " + $ + " && " + z + ".type || 'string'; if (" + $ + ") { ", B.async) D += " var async" + G + " = " + z + ".async; ";
            if (D += " " + z + " = " + z + ".validate; } if (  ", V) D += " (" + K + " !== undefined && typeof " + K + " != 'string') || ";
            if (D += " (", C != "ignore") {
                if (D += " (" + K + " && !" + z + " ", H) D += " && self._opts.unknownFormats.indexOf(" + K + ") == -1 ";
                D += ") || "
            }
            if (D += " (" + z + " && " + L + " == '" + Z + "' && !(typeof " + z + " == 'function' ? ", B.async) D += " (async" + G + " ? await " + z + "(" + X + ") : " + z + "(" + X + ")) ";
            else D += " " + z + "(" + X + ") ";
            D += " : " + z + ".test(" + X + "))))) {"
        } else {
            var z = B.formats[I];
            if (!z)
                if (C == "ignore") {
                    if (B.logger.warn('unknown format "' + I + '" ignored in schema at path "' + B.errSchemaPath + '"'), J) D += " if (true) { ";
                    return D
                } else if (H && C.indexOf(I) >= 0) {
                if (J) D += " if (true) { ";
                return D
            } else throw new Error('unknown format "' + I + '" is used in schema at path "' + B.errSchemaPath + '"');
            var $ = typeof z == "object" && !(z instanceof RegExp) && z.validate,
                L = $ && z.type || "string";
            if ($) {
                var N = z.async === !0;
                z = z.validate
            }
            if (L != Z) {
                if (J) D += " if (true) { ";
                return D
            }
            if (N) {
                if (!B.async) throw new Error("async format in sync schema");
                var R = "formats" + B.util.getProperty(I) + ".validate";
                D += " if (!(await " + R + "(" + X + "))) { "
            } else {
                D += " if (! ";
                var R = "formats" + B.util.getProperty(I);
                if ($) R += ".validate";
                if (typeof z == "function") D += " " + R + "(" + X + ") ";
                else D += " " + R + ".test(" + X + ") ";
                D += ") { "
            }
        }
        var O = O || [];
        if (O.push(D), D = "", B.createErrors !== !1) {
            if (D += " { keyword: 'format' , dataPath: (dataPath || '') + " + B.errorPath + " , schemaPath: " + B.util.toQuotedString(W) + " , params: { format:  ", V) D += "" + K;
            else D += "" + B.util.toQuotedString(I);
            if (D += "  } ", B.opts.messages !== !1) {
                if (D += ` , message: 'should match format "`, V) D += "' + " + K + " + '";
                else D += "" + B.util.escapeQuotes(I);
                D += `"' `
            }
            if (B.opts.verbose) {
                if (D += " , schema:  ", V) D += "validate.schema" + Y;
                else D += "" + B.util.toQuotedString(I);
                D += "         , parentSchema: validate.schema" + B.schemaPath + " , data: " + X + " "
            }
            D += " } "
        } else D += " {} ";
        var P = D;
        if (D = O.pop(), !B.compositeRule && J)
            if (B.async) D += " throw new ValidationError([" + P + "]); ";
            else D += " validate.errors = [" + P + "]; return false; ";
        else D += " var err = " + P + ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; ";
        if (D += " } ", J) D += " else { ";
        return D
    }
});