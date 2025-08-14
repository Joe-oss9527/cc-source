var gJ0 = E((Mr2) => {
    var Lr2 = Mr2,
        Q71 = F$(),
        IM = qI();

    function fJ0(A, B, Q, Z) {
        var D = !1;
        if (B.resolvedType)
            if (B.resolvedType instanceof Q71) {
                A("switch(d%s){", Z);
                for (var G = B.resolvedType.values, F = Object.keys(G), I = 0; I < F.length; ++I) {
                    if (G[F[I]] === B.typeDefault && !D) {
                        if (A("default:")('if(typeof(d%s)==="number"){m%s=d%s;break}', Z, Z, Z), !B.repeated) A("break");
                        D = !0
                    }
                    A("case%j:", F[I])("case %i:", G[F[I]])("m%s=%j", Z, G[F[I]])("break")
                }
                A("}")
            } else A('if(typeof d%s!=="object")', Z)("throw TypeError(%j)", B.fullName + ": object expected")("m%s=types[%i].fromObject(d%s)", Z, Q, Z);
        else {
            var Y = !1;
            switch (B.type) {
                case "double":
                case "float":
                    A("m%s=Number(d%s)", Z, Z);
                    break;
                case "uint32":
                case "fixed32":
                    A("m%s=d%s>>>0", Z, Z);
                    break;
                case "int32":
                case "sint32":
                case "sfixed32":
                    A("m%s=d%s|0", Z, Z);
                    break;
                case "uint64":
                    Y = !0;
                case "int64":
                case "sint64":
                case "fixed64":
                case "sfixed64":
                    A("if(util.Long)")("(m%s=util.Long.fromValue(d%s)).unsigned=%j", Z, Z, Y)('else if(typeof d%s==="string")', Z)("m%s=parseInt(d%s,10)", Z, Z)('else if(typeof d%s==="number")', Z)("m%s=d%s", Z, Z)('else if(typeof d%s==="object")', Z)("m%s=new util.LongBits(d%s.low>>>0,d%s.high>>>0).toNumber(%s)", Z, Z, Z, Y ? "true" : "");
                    break;
                case "bytes":
                    A('if(typeof d%s==="string")', Z)("util.base64.decode(d%s,m%s=util.newBuffer(util.base64.length(d%s)),0)", Z, Z, Z)("else if(d%s.length >= 0)", Z)("m%s=d%s", Z, Z);
                    break;
                case "string":
                    A("m%s=String(d%s)", Z, Z);
                    break;
                case "bool":
                    A("m%s=Boolean(d%s)", Z, Z);
                    break
            }
        }
        return A
    }
    Lr2.fromObject = function A(B) {
        var Q = B.fieldsArray,
            Z = IM.codegen(["d"], B.name + "$fromObject")("if(d instanceof this.ctor)")("return d");
        if (!Q.length) return Z("return new this.ctor");
        Z("var m=new this.ctor");
        for (var D = 0; D < Q.length; ++D) {
            var G = Q[D].resolve(),
                F = IM.safeProp(G.name);
            if (G.map) Z("if(d%s){", F)('if(typeof d%s!=="object")', F)("throw TypeError(%j)", G.fullName + ": object expected")("m%s={}", F)("for(var ks=Object.keys(d%s),i=0;i<ks.length;++i){", F), fJ0(Z, G, D, F + "[ks[i]]")("}")("}");
            else if (G.repeated) Z("if(d%s){", F)("if(!Array.isArray(d%s))", F)("throw TypeError(%j)", G.fullName + ": array expected")("m%s=[]", F)("for(var i=0;i<d%s.length;++i){", F), fJ0(Z, G, D, F + "[i]")("}")("}");
            else {
                if (!(G.resolvedType instanceof Q71)) Z("if(d%s!=null){", F);
                if (fJ0(Z, G, D, F), !(G.resolvedType instanceof Q71)) Z("}")
            }
        }
        return Z("return m")
    };

    function hJ0(A, B, Q, Z) {
        if (B.resolvedType)
            if (B.resolvedType instanceof Q71) A("d%s=o.enums===String?(types[%i].values[m%s]===undefined?m%s:types[%i].values[m%s]):m%s", Z, Q, Z, Z, Q, Z, Z);
            else A("d%s=types[%i].toObject(m%s,o)", Z, Q, Z);
        else {
            var D = !1;
            switch (B.type) {
                case "double":
                case "float":
                    A("d%s=o.json&&!isFinite(m%s)?String(m%s):m%s", Z, Z, Z, Z);
                    break;
                case "uint64":
                    D = !0;
                case "int64":
                case "sint64":
                case "fixed64":
                case "sfixed64":
                    A('if(typeof m%s==="number")', Z)("d%s=o.longs===String?String(m%s):m%s", Z, Z, Z)("else")("d%s=o.longs===String?util.Long.prototype.toString.call(m%s):o.longs===Number?new util.LongBits(m%s.low>>>0,m%s.high>>>0).toNumber(%s):m%s", Z, Z, Z, Z, D ? "true" : "", Z);
                    break;
                case "bytes":
                    A("d%s=o.bytes===String?util.base64.encode(m%s,0,m%s.length):o.bytes===Array?Array.prototype.slice.call(m%s):m%s", Z, Z, Z, Z, Z);
                    break;
                default:
                    A("d%s=m%s", Z, Z);
                    break
            }
        }
        return A
    }
    Lr2.toObject = function A(B) {
        var Q = B.fieldsArray.slice().sort(IM.compareFieldsById);
        if (!Q.length) return IM.codegen()("return {}");
        var Z = IM.codegen(["m", "o"], B.name + "$toObject")("if(!o)")("o={}")("var d={}"),
            D = [],
            G = [],
            F = [],
            I = 0;
        for (; I < Q.length; ++I)
            if (!Q[I].partOf)(Q[I].resolve().repeated ? D : Q[I].map ? G : F).push(Q[I]);
        if (D.length) {
            Z("if(o.arrays||o.defaults){");
            for (I = 0; I < D.length; ++I) Z("d%s=[]", IM.safeProp(D[I].name));
            Z("}")
        }
        if (G.length) {
            Z("if(o.objects||o.defaults){");
            for (I = 0; I < G.length; ++I) Z("d%s={}", IM.safeProp(G[I].name));
            Z("}")
        }
        if (F.length) {
            Z("if(o.defaults){");
            for (I = 0; I < F.length; ++I) {
                var Y = F[I],
                    W = IM.safeProp(Y.name);
                if (Y.resolvedType instanceof Q71) Z("d%s=o.enums===String?%j:%j", W, Y.resolvedType.valuesById[Y.typeDefault], Y.typeDefault);
                else if (Y.long) Z("if(util.Long){")("var n=new util.Long(%i,%i,%j)", Y.typeDefault.low, Y.typeDefault.high, Y.typeDefault.unsigned)("d%s=o.longs===String?n.toString():o.longs===Number?n.toNumber():n", W)("}else")("d%s=o.longs===String?%j:%i", W, Y.typeDefault.toString(), Y.typeDefault.toNumber());
                else if (Y.bytes) {
                    var J = "[" + Array.prototype.slice.call(Y.typeDefault).join(",") + "]";
                    Z("if(o.bytes===String)d%s=%j", W, String.fromCharCode.apply(String, Y.typeDefault))("else{")("d%s=%s", W, J)("if(o.bytes!==Array)d%s=util.newBuffer(d%s)", W, W)("}")
                } else Z("d%s=%j", W, Y.typeDefault)
            }
            Z("}")
        }
        var X = !1;
        for (I = 0; I < Q.length; ++I) {
            var Y = Q[I],
                V = B._fieldsArray.indexOf(Y),
                W = IM.safeProp(Y.name);
            if (Y.map) {
                if (!X) X = !0, Z("var ks2");
                Z("if(m%s&&(ks2=Object.keys(m%s)).length){", W, W)("d%s={}", W)("for(var j=0;j<ks2.length;++j){"), hJ0(Z, Y, V, W + "[ks2[j]]")("}")
            } else if (Y.repeated) Z("if(m%s&&m%s.length){", W, W)("d%s=[]", W)("for(var j=0;j<m%s.length;++j){", W), hJ0(Z, Y, V, W + "[j]")("}");
            else if (Z("if(m%s!=null&&m.hasOwnProperty(%j)){", W, Y.name), hJ0(Z, Y, V, W), Y.partOf) Z("if(o.oneofs)")("d%s=%j", IM.safeProp(Y.partOf.name), Y.name);
            Z("}")
        }
        return Z("return d")
    }
});