var bJ0 = E((Pm5, Nr2) => {
    Nr2.exports = NC6;
    var $C6 = F$(),
        xJ0 = qI();

    function TE(A, B) {
        return A.name + ": " + B + (A.repeated && B !== "array" ? "[]" : A.map && B !== "object" ? "{k:" + A.keyType + "}" : "") + " expected"
    }

    function vJ0(A, B, Q, Z) {
        if (B.resolvedType)
            if (B.resolvedType instanceof $C6) {
                A("switch(%s){", Z)("default:")("return%j", TE(B, "enum value"));
                for (var D = Object.keys(B.resolvedType.values), G = 0; G < D.length; ++G) A("case %i:", B.resolvedType.values[D[G]]);
                A("break")("}")
            } else A("{")("var e=types[%i].verify(%s);", Q, Z)("if(e)")("return%j+e", B.name + ".")("}");
        else switch (B.type) {
            case "int32":
            case "uint32":
            case "sint32":
            case "fixed32":
            case "sfixed32":
                A("if(!util.isInteger(%s))", Z)("return%j", TE(B, "integer"));
                break;
            case "int64":
            case "uint64":
            case "sint64":
            case "fixed64":
            case "sfixed64":
                A("if(!util.isInteger(%s)&&!(%s&&util.isInteger(%s.low)&&util.isInteger(%s.high)))", Z, Z, Z, Z)("return%j", TE(B, "integer|Long"));
                break;
            case "float":
            case "double":
                A('if(typeof %s!=="number")', Z)("return%j", TE(B, "number"));
                break;
            case "bool":
                A('if(typeof %s!=="boolean")', Z)("return%j", TE(B, "boolean"));
                break;
            case "string":
                A("if(!util.isString(%s))", Z)("return%j", TE(B, "string"));
                break;
            case "bytes":
                A('if(!(%s&&typeof %s.length==="number"||util.isString(%s)))', Z, Z, Z)("return%j", TE(B, "buffer"));
                break
        }
        return A
    }

    function qC6(A, B, Q) {
        switch (B.keyType) {
            case "int32":
            case "uint32":
            case "sint32":
            case "fixed32":
            case "sfixed32":
                A("if(!util.key32Re.test(%s))", Q)("return%j", TE(B, "integer key"));
                break;
            case "int64":
            case "uint64":
            case "sint64":
            case "fixed64":
            case "sfixed64":
                A("if(!util.key64Re.test(%s))", Q)("return%j", TE(B, "integer|Long key"));
                break;
            case "bool":
                A("if(!util.key2Re.test(%s))", Q)("return%j", TE(B, "boolean key"));
                break
        }
        return A
    }

    function NC6(A) {
        var B = xJ0.codegen(["m"], A.name + "$verify")('if(typeof m!=="object"||m===null)')("return%j", "object expected"),
            Q = A.oneofsArray,
            Z = {};
        if (Q.length) B("var p={}");
        for (var D = 0; D < A.fieldsArray.length; ++D) {
            var G = A._fieldsArray[D].resolve(),
                F = "m" + xJ0.safeProp(G.name);
            if (G.optional) B("if(%s!=null&&m.hasOwnProperty(%j)){", F, G.name);
            if (G.map) B("if(!util.isObject(%s))", F)("return%j", TE(G, "object"))("var k=Object.keys(%s)", F)("for(var i=0;i<k.length;++i){"), qC6(B, G, "k[i]"), vJ0(B, G, D, F + "[k[i]]")("}");
            else if (G.repeated) B("if(!Array.isArray(%s))", F)("return%j", TE(G, "array"))("for(var i=0;i<%s.length;++i){", F), vJ0(B, G, D, F + "[i]")("}");
            else {
                if (G.partOf) {
                    var I = xJ0.safeProp(G.partOf.name);
                    if (Z[G.partOf.name] === 1) B("if(p%s===1)", I)("return%j", G.partOf.name + ": multiple values");
                    Z[G.partOf.name] = 1, B("p%s=1", I)
                }
                vJ0(B, G, D, F)
            }
            if (G.optional) B("}")
        }
        return B("return null")
    }
});