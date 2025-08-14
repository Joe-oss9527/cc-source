var lJ0 = E((bm5, ur2) => {
    ur2.exports = gC6;
    var hC6 = F$(),
        sJ0 = Ym(),
        rJ0 = qI();

    function gr2(A, B, Q, Z) {
        return B.resolvedType.group ? A("types[%i].encode(%s,w.uint32(%i)).uint32(%i)", Q, Z, (B.id << 3 | 3) >>> 0, (B.id << 3 | 4) >>> 0) : A("types[%i].encode(%s,w.uint32(%i).fork()).ldelim()", Q, Z, (B.id << 3 | 2) >>> 0)
    }

    function gC6(A) {
        var B = rJ0.codegen(["m", "w"], A.name + "$encode")("if(!w)")("w=Writer.create()"),
            Q, Z, D = A.fieldsArray.slice().sort(rJ0.compareFieldsById);
        for (var Q = 0; Q < D.length; ++Q) {
            var G = D[Q].resolve(),
                F = A._fieldsArray.indexOf(G),
                I = G.resolvedType instanceof hC6 ? "int32" : G.type,
                Y = sJ0.basic[I];
            if (Z = "m" + rJ0.safeProp(G.name), G.map) {
                if (B("if(%s!=null&&Object.hasOwnProperty.call(m,%j)){", Z, G.name)("for(var ks=Object.keys(%s),i=0;i<ks.length;++i){", Z)("w.uint32(%i).fork().uint32(%i).%s(ks[i])", (G.id << 3 | 2) >>> 0, 8 | sJ0.mapKey[G.keyType], G.keyType), Y === void 0) B("types[%i].encode(%s[ks[i]],w.uint32(18).fork()).ldelim().ldelim()", F, Z);
                else B(".uint32(%i).%s(%s[ks[i]]).ldelim()", 16 | Y, I, Z);
                B("}")("}")
            } else if (G.repeated) {
                if (B("if(%s!=null&&%s.length){", Z, Z), G.packed && sJ0.packed[I] !== void 0) B("w.uint32(%i).fork()", (G.id << 3 | 2) >>> 0)("for(var i=0;i<%s.length;++i)", Z)("w.%s(%s[i])", I, Z)("w.ldelim()");
                else if (B("for(var i=0;i<%s.length;++i)", Z), Y === void 0) gr2(B, G, F, Z + "[i]");
                else B("w.uint32(%i).%s(%s[i])", (G.id << 3 | Y) >>> 0, I, Z);
                B("}")
            } else {
                if (G.optional) B("if(%s!=null&&Object.hasOwnProperty.call(m,%j))", Z, G.name);
                if (Y === void 0) gr2(B, G, F, Z);
                else B("w.uint32(%i).%s(%s)", (G.id << 3 | Y) >>> 0, I, Z)
            }
        }
        return B("return w")
    }
});