var _J0 = E((Tm5, qr2) => {
    qr2.exports = wC6;
    var EC6 = F$(),
        MP = Ym(),
        $r2 = qI();

    function UC6(A) {
        return "missing required '" + A.name + "'"
    }

    function wC6(A) {
        var B = $r2.codegen(["r", "l"], A.name + "$decode")("if(!(r instanceof Reader))")("r=Reader.create(r)")("var c=l===undefined?r.len:r.pos+l,m=new this.ctor" + (A.fieldsArray.filter(function(I) {
            return I.map
        }).length ? ",k,value" : ""))("while(r.pos<c){")("var t=r.uint32()");
        if (A.group) B("if((t&7)===4)")("break");
        B("switch(t>>>3){");
        var Q = 0;
        for (; Q < A.fieldsArray.length; ++Q) {
            var Z = A._fieldsArray[Q].resolve(),
                D = Z.resolvedType instanceof EC6 ? "int32" : Z.type,
                G = "m" + $r2.safeProp(Z.name);
            if (B("case %i: {", Z.id), Z.map) {
                if (B("if(%s===util.emptyObject)", G)("%s={}", G)("var c2 = r.uint32()+r.pos"), MP.defaults[Z.keyType] !== void 0) B("k=%j", MP.defaults[Z.keyType]);
                else B("k=null");
                if (MP.defaults[D] !== void 0) B("value=%j", MP.defaults[D]);
                else B("value=null");
                if (B("while(r.pos<c2){")("var tag2=r.uint32()")("switch(tag2>>>3){")("case 1: k=r.%s(); break", Z.keyType)("case 2:"), MP.basic[D] === void 0) B("value=types[%i].decode(r,r.uint32())", Q);
                else B("value=r.%s()", D);
                if (B("break")("default:")("r.skipType(tag2&7)")("break")("}")("}"), MP.long[Z.keyType] !== void 0) B('%s[typeof k==="object"?util.longToHash(k):k]=value', G);
                else B("%s[k]=value", G)
            } else if (Z.repeated) {
                if (B("if(!(%s&&%s.length))", G, G)("%s=[]", G), MP.packed[D] !== void 0) B("if((t&7)===2){")("var c2=r.uint32()+r.pos")("while(r.pos<c2)")("%s.push(r.%s())", G, D)("}else");
                if (MP.basic[D] === void 0) B(Z.resolvedType.group ? "%s.push(types[%i].decode(r))" : "%s.push(types[%i].decode(r,r.uint32()))", G, Q);
                else B("%s.push(r.%s())", G, D)
            } else if (MP.basic[D] === void 0) B(Z.resolvedType.group ? "%s=types[%i].decode(r)" : "%s=types[%i].decode(r,r.uint32())", G, Q);
            else B("%s=r.%s()", G, D);
            B("break")("}")
        }
        B("default:")("r.skipType(t&7)")("break")("}")("}");
        for (Q = 0; Q < A._fieldsArray.length; ++Q) {
            var F = A._fieldsArray[Q];
            if (F.required) B("if(!m.hasOwnProperty(%j))", F.name)("throw util.ProtocolError(%j,{instance:m})", UC6(F))
        }
        return B("return m")
    }
});